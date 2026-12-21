'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { type SizeTypeValues, ViewWidth, type ViewWidthType } from '../../lib/adaptivity';
import { mergeCalls } from '../../lib/mergeCalls';
import { Clickable, type ClickableProps } from '../Clickable/Clickable';
import { checkClickable } from '../Clickable/helpers';
import { Ripple, useMaybeNeedRipple, useRipple } from './Ripple';
import { activeClass, DEFAULT_STATE_MODE, hoverClass, type StateProps } from './state';
import styles from './Tappable.module.css';
import groupStylesGlobal from '../Group/Group.global.module.css';

function getViewWidthClassName(
  viewWidth: ViewWidthType | 'none',
  legacySizeX: SizeTypeValues | undefined,
) {
  // TODO (next major): remove this condition
  if (legacySizeX !== undefined && legacySizeX === 'compact') {
    return styles.withBorder;
  }
  if (viewWidth === 'none') {
    return styles.withBorderOnSmallTabletMinus;
  }
  if (viewWidth < ViewWidth.SMALL_TABLET) {
    return styles.withBorder;
  }
  return;
}

function hasPointerClassName(hasPointer: boolean | undefined) {
  switch (hasPointer) {
    case undefined:
      return styles.hasPointerNone;
    case false:
      return styles.hasPointerFalse;
  }

  return undefined;
}

export interface TappableProps extends ClickableProps, StateProps {
  /**
   * Sets the element border-radius
   * In `auto` mode `border-radius: 0` on small screens, otherwise set by the `--spaces--size_border_radius--regular` token.
   */
  borderRadiusMode?: 'auto' | 'inherit' | undefined;
  /**
   * @deprecated Will be removed in a future major version.
   *
   * Use the `activeMode` prop.
   */
  activeClassName?: string | undefined; // TODO (next major): remove the unused prop.
  /**
   * @deprecated Will be removed in a future major version.
   *
   * Use the `hoverMode` prop.
   */
  hoverClassName?: string | undefined; // TODO (next major): remove the unused prop.
}

/**
 * @deprecated Do not extend this type or TappableProps.
 *
 * Components do not need the extra props of the Tappable component.
 */
export type TappableOmitProps = Omit<
  TappableProps,
  'DefaultComponent' | 'baseClassName' | 'baseStyle'
>;

export const Tappable = ({
  baseClassName,
  borderRadiusMode = 'auto',
  children,
  hoverMode = DEFAULT_STATE_MODE,
  activeMode = DEFAULT_STATE_MODE,
  onPointerDown,
  onPointerCancel,
  ...restProps
}: TappableProps): React.ReactNode => {
  const isClickable = checkClickable(restProps);

  const { sizeX: legacySizeX, viewWidth = 'none', hasPointer } = useAdaptivity();

  const needRipple = useMaybeNeedRipple(activeMode, hasPointer);
  const { clicks, ...rippleEvents } = useRipple(needRipple, hasPointer);

  const handlers = mergeCalls(rippleEvents, {
    onPointerDown,
    onPointerCancel,
  });

  const typeProps = restProps.Component === 'button' ? { type: 'button' } : {};

  return (
    <Clickable
      baseClassName={classNames(
        groupStylesGlobal.groupNestedTappable,
        baseClassName,
        styles.host,
        getViewWidthClassName(viewWidth, legacySizeX),
        borderRadiusMode === 'inherit' && styles.borderRadiusInherit,
        hasPointerClassName(hasPointer),
      )}
      hoverClassName={hoverClass(hoverMode)}
      activeClassName={activeClass(activeMode)}
      {...typeProps}
      {...handlers}
      {...restProps}
    >
      {children}
      {isClickable && (hoverMode === 'background' || activeMode === 'background') && (
        <Ripple needRipple={needRipple} clicks={clicks} />
      )}
    </Clickable>
  );
};
