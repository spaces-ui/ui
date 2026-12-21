'use client';

import * as React from 'react';
import { classNames, hasReactNode, isPrimitiveReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useExternRef } from '../../hooks/useExternRef';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import type { HasComponent, HasRender, HasRootRef } from '../../types';
import { Removable, type RemovableProps } from '../Removable/Removable';
import { RootComponent } from '../RootComponent/RootComponent';
import { Footnote } from '../Typography/Footnote/Footnote';
import { FormItemTop } from './FormItemTop/FormItemTop';
import { FormItemTopAside } from './FormItemTop/FormItemTopAside';
import { FormItemTopLabel } from './FormItemTop/FormItemTopLabel';
import { FormItemContext } from './context';
import stylesGlobal from './FormItem.global.module.css';
import styles from './FormItem.module.css';
import stylesIconButtonGlobal from '../IconButton/IconButton.global.module.css';

const densityClassNames = {
  none: classNames(styles.densityNone, stylesGlobal.formItemDensityNone),
  compact: classNames(styles.densityCompact, stylesGlobal.formItemDensityCompact),
};

const stylesStatus = {
  error: classNames(styles.statusError, stylesGlobal.formItemStatusError),
  valid: classNames(styles.statusValid, stylesGlobal.formItemStatusValid),
};

export interface FormItemProps
  extends React.AllHTMLAttributes<HTMLElement>,
    HasRootRef<HTMLElement>,
    HasComponent,
    HasRender<HTMLElement>,
    RemovableProps {
  /**
   * Extra element shown above the content.
   */
  top?: React.ReactNode | undefined;
  /**
   * Passed when `top` is used.
   *
   * `id` for `top`.
   */
  topId?: string | undefined;
  /**
   * Multiline title. By default, the text does not wrap on overflow.
   */
  topMultiline?: boolean | undefined;
  /**
   * Changes the tag used for top.
   * If left empty, the top tag is span.
   * If left empty and htmlFor is used, the top tag is label.
   */
  topComponent?: React.ElementType | undefined;
  /**
   * Extra element shown below the content.
   */
  bottom?: React.ReactNode | undefined;
  /**
   * Passed when `bottom` is used.
   *
   * Must match the `aria-describedby` passed to the component that handles user input.
   */
  bottomId?: string | undefined;
  /**
   * Status that affects the component style.
   */
  status?: 'default' | 'error' | 'valid' | undefined;
  /**
   * Allows removing `FormItem`. Recommended only for `Input` or `Select`.
   *
   * The `indent` mode is for visual indentation.
   */
  removable?: boolean | 'indent' | undefined;
  /**
   * Removes the outer margins around the component.
   * @since 5.8.0
   */
  noPadding?: boolean | undefined;
  /**
   * Marks the field as required.
   */
  required?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/form-item
 */
export const FormItem: React.FC<FormItemProps> & {
  Top: typeof FormItemTop;
  TopLabel: typeof FormItemTopLabel;
  TopAside: typeof FormItemTopAside;
} = ({
  children,
  top,
  topId,
  topMultiline = false,
  topComponent: topComponentProp,
  bottom,
  status = 'default',
  removable,
  onRemove,
  removePlaceholder = 'Delete',
  getRootRef,
  ref: refProp,
  htmlFor,
  bottomId,
  noPadding,
  required = false,
  disabled,
  ...restProps
}: FormItemProps) => {
  const rootEl = useExternRef(getRootRef, refProp);
  const { density = 'none' } = useAdaptivity();

  const wrappedChildren = (
    <React.Fragment>
      {isPrimitiveReactNode(top) ? (
        <FormItemTop>
          <FormItemTopLabel htmlFor={htmlFor} Component={topComponentProp} id={topId}>
            {top}
          </FormItemTopLabel>
        </FormItemTop>
      ) : hasReactNode(top) ? (
        top
      ) : null}
      {children}
      {hasReactNode(bottom) && (
        <Footnote
          className={styles.bottom}
          id={bottomId}
          role={status === 'error' ? 'alert' : undefined}
        >
          {bottom}
        </Footnote>
      )}
    </React.Fragment>
  );

  const context = React.useMemo(() => ({ required, topMultiline }), [required, topMultiline]);

  return (
    <RootComponent
      {...restProps}
      getRootRef={rootEl}
      baseClassName={classNames(
        styles.host,
        stylesGlobal.formItemHost,
        !noPadding && styles.withPadding,
        stylesGlobal.formItem,
        status !== 'default' && stylesStatus[status],
        density !== 'regular' && densityClassNames[density],
        hasReactNode(top) && stylesGlobal.formItemWithTop,
        removable && classNames(styles.withRemovable, stylesGlobal.formItemRemovable),
        removable && stylesIconButtonGlobal.iconButtonFormItemRemovable,
      )}
    >
      <FormItemContext.Provider value={context}>
        {removable ? (
          <Removable
            align="start"
            onRemove={(e) => {
              if (rootEl?.current) {
                onRemove?.(e, rootEl.current);
              }
            }}
            removePlaceholder={removePlaceholder}
            indent={removable === 'indent'}
            noPadding={noPadding}
            disabled={disabled}
          >
            <div className={classNames(styles.removable, stylesGlobal.formItemRemovableInner)}>
              {wrappedChildren}
            </div>
          </Removable>
        ) : (
          wrappedChildren
        )}
      </FormItemContext.Provider>
    </RootComponent>
  );
};

FormItem.Top = FormItemTop;
FormItem.TopLabel = FormItemTopLabel;
FormItem.TopAside = FormItemTopAside;

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(FormItem.Top, 'FormItem.Top');
  defineComponentDisplayNames(FormItem.TopLabel, 'FormItem.TopLabel');
  defineComponentDisplayNames(FormItem.TopAside, 'FormItem.TopAside');
}
