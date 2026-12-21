'use client';

import * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useRootRef } from '../../hooks/useExternRef';
import { usePlatform } from '../../hooks/usePlatform';
import type { Elevation, HasAlign } from '../../types';
import { Spinner } from '../Spinner/Spinner';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import '../Tappable/Tappable.module.css';
import '../Spinner/Spinner.module.css';
import styles from './Button.module.css';

const stylesElevation = {
  '1': styles.elevation1,
  '2': styles.elevation2,
  '3': styles.elevation3,
  '4': styles.elevation4,
};

const stylesSize = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
};

const stylesMode = {
  primary: styles.modePrimary,
  secondary: styles.modeSecondary,
  tertiary: styles.modeTertiary,
  outline: styles.modeOutline,
  link: styles.modeLink,
};

const stylesAppearance = {
  'accent': styles.appearanceAccent,
  'positive': styles.appearancePositive,
  'negative': styles.appearanceNegative,
  'neutral': styles.appearanceNeutral,
  'overlay': styles.appearanceOverlay,
  'accent-invariable': styles.appearanceAccentInvariable,
};

const stylesAlign = {
  left: styles.alignLeft,
  right: styles.alignRight,
};

const densityClassNames = {
  none: styles.densityNone,
  regular: styles.densityRegular,
};

export interface SpacesUIButtonProps extends HasAlign {
  /**
   * Button display mode.
   */
  mode?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'link' | undefined;
  /**
   * Button color scheme.
   */
  appearance?:
    | 'accent'
    | 'positive'
    | 'negative'
    | 'neutral'
    | 'overlay'
    | 'accent-invariable'
    | undefined;
  /**
   * Button size.
   */
  size?: 's' | 'm' | 'l' | undefined;
  /**
   * Stretches the button to the full container width.
   */
  stretched?: boolean | undefined;
  /**
   * Content shown before the main button content.
   */
  before?: React.ReactNode | undefined;
  /**
   * Content shown after the main button content.
   */
  after?: React.ReactNode | undefined;
  /**
   * Turns on the loading state (shows a spinner).
   *
   * ⚠️ **Important for accessibility**: with `loading={true}` the component automatically
   * sets `aria-label` to `loadingLabel` ("Loading..." by default)
   * so a screen reader can announce the loading context. You can override this value
   * with the `loadingLabel` prop.
   *
   * @example
   * <Button loading>Save</Button>
   * // The screen reader announces: "Loading..., button"
   *
   * @example
   * <Button loading loadingLabel="Saving data...">Save</Button>
   */
  loading?: boolean | undefined;
  /**
   * `aria-label` text for the loading state.
   * Replaces the `aria-label` passed to the component only when `loading={true}`.
   */
  loadingLabel?: string | undefined;
  /**
   * Disables the loading spinner animation.
   */
  disableSpinnerAnimation?: boolean | undefined;
  /**
   * Adds rounded corners to the button.
   */
  rounded?: boolean | undefined;
  /**
   * Adds a shadow to the button.
   */
  elevation?: Elevation | undefined;
}

export interface ButtonProps extends Omit<TappableOmitProps, 'size'>, SpacesUIButtonProps {}

/**
 * @see https://spaces-ui.github.io/ui/components/button
 */
export const Button = ({
  size = 's',
  mode = 'primary',
  appearance = 'accent',
  stretched = false,
  align = 'center',
  children,
  before,
  after,
  getRootRef: getRootRefProp,
  ref: refProp,
  loading,
  loadingLabel = 'Loading...',
  onClick,
  disableSpinnerAnimation,
  rounded,
  disabled,
  href,
  'aria-label': ariaLabelProp,
  elevation,
  ...restProps
}: ButtonProps): React.ReactNode => {
  const getRootRef = useRootRef(getRootRefProp, refProp);
  const hasIconOnly = !children && Boolean(after) !== Boolean(before);
  const { density = 'none' } = useAdaptivity();
  const platform = usePlatform();

  const isDisabled = disabled || loading;
  const hasHref = href !== undefined;

  const ariaLabel = loading ? loadingLabel : ariaLabelProp;

  const buttonProps = React.useMemo(() => {
    if (hasHref) {
      return isDisabled
        ? {
            // For disabled/loading links, remove href and add role="link"
            // per https://w3c.github.io/html-aria/#example-communicate-a-disabled-link-with-aria
            'role': 'link' as const,
            'Component': 'a' as const,
            'aria-disabled': isDisabled,
          }
        : {
            href,
            'aria-disabled': isDisabled,
          };
    } else {
      return {
        Component: 'button' as const,
        disabled,
      };
    }
  }, [disabled, hasHref, href, isDisabled]);

  return (
    <Tappable
      hoverMode={styles.hover}
      activeMode={styles.active}
      focusVisibleMode="outside"
      aria-busy={loading}
      hasHover={!loading}
      hasActive={!loading}
      {...buttonProps}
      {...restProps}
      aria-label={ariaLabel}
      onClick={isDisabled ? undefined : onClick}
      baseClassName={classNames(
        styles.host,
        stylesSize[size],
        stylesMode[mode],
        stylesAppearance[appearance],
        align !== 'center' && stylesAlign[align],
        density !== 'compact' && densityClassNames[density],
        platform === 'ios' && styles.ios,
        stretched && styles.stretched,
        hasIconOnly && !stretched && styles.singleIcon,
        loading && styles.loading,
        rounded && styles.rounded,
        disabled && styles.disabled,
        elevation && stylesElevation[elevation],
      )}
      getRootRef={getRootRef}
    >
      {loading && (
        <Spinner
          size={size === 's' ? 's' : 'm'}
          className={styles.spinner}
          disableAnimation={disableSpinnerAnimation}
          noColor
          aria-hidden="true"
        />
      )}
      <span className={styles.in}>
        {hasReactNode(before) && (
          <span
            className={styles.before}
            role="presentation"
            data-testid={process.env.NODE_ENV === 'test' ? 'before' : undefined}
          >
            {before}
          </span>
        )}
        {hasReactNode(children) && (
          <span
            className={styles.content}
            data-testid={process.env.NODE_ENV === 'test' ? 'children' : undefined}
          >
            {children}
          </span>
        )}
        {hasReactNode(after) && (
          <span
            className={styles.after}
            role="presentation"
            data-testid={process.env.NODE_ENV === 'test' ? 'after' : undefined}
          >
            {after}
          </span>
        )}
      </span>
    </Tappable>
  );
};
