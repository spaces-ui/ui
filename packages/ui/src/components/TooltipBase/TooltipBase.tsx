import type * as React from 'react';
import { Icon16Cancel } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../types';
import { DefaultIcon } from '../FloatingArrow/DefaultIcon';
import { FloatingArrow, type FloatingArrowProps } from '../FloatingArrow/FloatingArrow';
import { RootComponent } from '../RootComponent/RootComponent';
import { Tappable } from '../Tappable/Tappable';
import { Subhead } from '../Typography/Subhead/Subhead';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './TooltipBase.module.css';

export const TOOLTIP_MAX_WIDTH = 220;

const stylesAppearance = {
  accent: styles.appearanceAccent,
  white: styles.appearanceWhite,
  black: styles.appearanceBlack,
  inversion: styles.appearanceInversion,
};

export interface TooltipBaseProps
  extends Omit<HTMLAttributesWithRootRef<HTMLDivElement>, 'children' | 'title'> {
  /**
   * Tooltip style.
   */
  appearance?: 'accent' | 'neutral' | 'white' | 'black' | 'inversion' | undefined;
  /**
   * Tooltip text.
   */
  description?: React.ReactNode | undefined;
  /**
   * Tooltip title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Action element.
   */
  action?: React.ReactNode | undefined;
  /**
   * [a11y] Id of the tooltip title.
   * Can be used to link an element with `role="dialog"` and the title via `aria-labelledby`.
   */
  titleId?: string | undefined;
  /**
   * To show the pointer, pass at least `coords` and `placement`.
   */
  arrowProps?: Omit<FloatingArrowProps, 'Icon'> | undefined;
  /**
   * Custom SVG icon.
   *
   * Requirements:
   *
   * 1. The icon must point up by default (a.k.a `IconUp`).
   * 2. To avoid a gap between the arrow and the content on some screens,
   *    stretch the curve by `1px` in height and increase the SVG `height` and `viewBox` by that amount.
   *    (this avoids a rendering gap at some zoom levels).
   * 3. Make sure the component accepts all valid SVG attributes.
   * 4. Make sure the SVG and its elements inherit the color via `fill="currentColor"`.
   * 5. If the arrow overlaps the anchor element, increase the offset between the target and the popup elements.
   */
  ArrowIcon?: FloatingArrowProps['Icon'] | undefined;
  /**
   * Custom css classes added to the root element.
   */
  className?: string | undefined;
  /**
   * Overrides the default maximum width.
   *
   * Passing `null` removes `max-width` from the element entirely.
   */
  maxWidth?: number | string | null | undefined;
  /**
   * Hidden text of the close button.
   */
  closeIconLabel?: string | undefined;
  /**
   * Close button click handler. When passed, the icon is shown.
   */
  onCloseIconClick?: ((event: React.MouseEvent<HTMLButtonElement>) => void) | undefined;
}

/**
 * Low-level component for rendering a tooltip.
 * @private
 */
export const TooltipBase = ({
  appearance = 'accent',
  arrowProps,
  ArrowIcon = DefaultIcon,
  description,
  title,
  titleId,
  action,
  maxWidth = TOOLTIP_MAX_WIDTH,
  closeIconLabel = 'Close',
  onCloseIconClick,
  className,
  ...restProps
}: TooltipBaseProps): React.ReactNode => {
  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        styles.host,
        appearance !== 'neutral' && stylesAppearance[appearance],
        className,
      )}
      role="tooltip"
    >
      {arrowProps && (
        <FloatingArrow
          {...arrowProps}
          iconClassName={classNames(styles.arrow, arrowProps.iconClassName)}
          Icon={ArrowIcon}
        />
      )}
      <div className={styles.content} style={maxWidth !== null ? { maxWidth } : undefined}>
        <div>
          {hasReactNode(title) && (
            <Subhead id={titleId} className={styles.title} weight="2">
              {title}
            </Subhead>
          )}
          {hasReactNode(description) && (
            <Subhead className={styles.description}>{description}</Subhead>
          )}
          {hasReactNode(action) && action}
        </div>
        {typeof onCloseIconClick === 'function' && (
          <Tappable
            Component="button"
            className={styles.closeButton}
            hoverMode="opacity"
            activeMode="opacity"
            onClick={onCloseIconClick}
          >
            <VisuallyHidden>{closeIconLabel}</VisuallyHidden>
            <Icon16Cancel display="block" />
          </Tappable>
        )}
      </div>
    </RootComponent>
  );
};
