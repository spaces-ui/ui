import * as React from 'react';
import { getMergedSameEventsByProps } from '../helpers/getMergedSameEventsByProps';
import {
  isDOMTypeElement,
  isForwardRefElement,
  isValidNotReactFragmentElement,
} from '../lib/utils';
import { warnOnce } from '../lib/warnOnce';
import type { HasRootRef } from '../types';
import { useExternRef } from './useExternRef';

const warn = warnOnce('usePatchChildren');

type InjectProps<T> = React.HTMLAttributes<T> &
  React.Attributes & {
    ref?: React.Ref<T> | undefined;
  };

type ExpectedReactElement<T> = React.ReactElement<HasRootRef<T> & React.DOMAttributes<T>>;

type ChildrenElement<T> = ExpectedReactElement<T> | React.ReactNode;

function useWarn<ElementType extends HTMLElement = HTMLElement>(
  shouldUseRef: boolean,
  childRef: React.RefObject<ElementType | null>,
) {
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      if (!childRef.current && !shouldUseRef) {
        warn(
          'It seems a component that does not support the getRootRef prop was passed to children. We cannot get a reference to the root DOM element of this component',
          'error',
        );
      }
    }
  }, [shouldUseRef, childRef]);
}

/**
 * The hook patches the passed component so you can get a ref to its
 * DOM element. Extra parameters can also be passed.
 *
 * @param children
 * @param injectProps
 * @param externRef – useful when you need to pass `ref` to an element higher up.
 *
 * 👎 Without the `externRef` parameter
 * ```ts
 * const { ref } = useSomeHook();
 * const [childRef, child] = usePatchChildren(children);
 * React.useLayoutEffect(() => {
 *   ref.current = childRef.current; // or ref.current(childRef.current)
 * }, [childRef]);
 * ```
 *
 * 👍 With the `externRef` parameter
 * ```ts
 * const { ref } = useSomeHook();
 * const [childRef, child] = usePatchChildren(children, undefined, ref);
 * ```
 */
export const usePatchChildren = <ElementType extends HTMLElement = HTMLElement>(
  children?: ChildrenElement<ElementType>,
  injectProps?: InjectProps<ElementType>,
  externRef?: React.Ref<ElementType>,
): [React.RefObject<ElementType | null>, ChildrenElement<ElementType> | undefined] => {
  const isValidElementResult = isValidNotReactFragmentElement(children);
  const isDOMTypeElementResult =
    isValidElementResult &&
    isDOMTypeElement<React.HTMLAttributes<ElementType>, ElementType>(children);

  const isForwardedRefElementResult =
    isValidElementResult &&
    isForwardRefElement<React.HTMLAttributes<ElementType>, ElementType>(children);

  const shouldUseRef = isDOMTypeElementResult || isForwardedRefElementResult;
  const childRef = useExternRef<ElementType>(
    shouldUseRef ? children.ref : isValidElementResult ? children.props.getRootRef : undefined,
    externRef,
  );

  const mergedEventsByInjectProps = getMergedSameEventsByProps(
    injectProps ? injectProps : {},
    isValidElementResult ? children.props : {},
  );

  const props = shouldUseRef
    ? { ref: childRef, ...injectProps, ...mergedEventsByInjectProps }
    : isValidElementResult
      ? { getRootRef: childRef, ...injectProps, ...mergedEventsByInjectProps }
      : undefined;

  const patchedChildren = isValidElementResult ? React.cloneElement(children, props) : children;

  useWarn(shouldUseRef, childRef);

  return [childRef, patchedChildren];
};
