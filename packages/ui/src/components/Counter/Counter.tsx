import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { mergeStyle } from '../../helpers/mergeStyle';
import type { CSSCustomProperties, HTMLAttributesWithRootRef } from '../../types';
import { Caption } from '../Typography/Caption/Caption';
import { Headline } from '../Typography/Headline/Headline';
import styles from './Counter.module.css';
import panelHeaderButtonStylesGlobal from '../PanelHeaderButton/PanelHeaderButton.global.module.css';
import tabbarStylesGlobal from '../TabbarItem/TabbarItem.global.module.css';

const modeClassNames = {
  primary: styles.modePrimary,
  contrast: styles.modeContrast,
  tertiary: styles.modeTertiary,
  inherit: styles.modeInherit,
};

const appearanceClassNames: Record<string, string> = {
  'custom': styles.appearanceCustom,
  'accent': styles.appearanceAccent,
  'neutral': styles.appearanceNeutral,
  'accent-green': styles.appearanceAccentGreen,
  'accent-red': styles.appearanceAccentRed,
};

const sizeClassNames = {
  s: styles.sizeS,
  m: styles.sizeM,
};

export interface CounterProps extends HTMLAttributesWithRootRef<HTMLSpanElement> {
  /**
   * Counter display mode.
   */
  mode?: 'primary' | 'contrast' | 'tertiary' | 'inherit' | undefined;

  /**
   * Counter appearance.
   */
  appearance?: 'accent' | 'neutral' | 'accent-green' | 'accent-red' | 'custom' | undefined;

  /**
   * Custom color (works only with appearance="custom")
   * - With mode="primary" - changes the background
   * - With mode="contrast" - changes the text color
   * - With mode="tertiary" - changes the text color
   * - With mode="inherit" - has no effect.
   */
  color?: string | undefined;
  /**
   * Counter size.
   */
  size?: 's' | 'm' | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/counter
 */
export const Counter = ({
  mode = 'inherit',
  appearance: appearanceProp,
  color,
  size = 'm',
  children,
  className,
  style: styleProp,
  ...restProps
}: CounterProps): React.ReactNode => {
  const appearance = mode === 'inherit' ? undefined : appearanceProp || 'accent';
  let style: (React.CSSProperties & CSSCustomProperties<string | undefined>) | undefined;

  if (mode !== 'inherit' && appearance === 'custom' && color) {
    style =
      mode === 'primary'
        ? { '--spaces_internal--counter_background': color }
        : { '--spaces_internal--counter_foreground': color };
  }

  if (React.Children.count(children) === 0) {
    return null;
  }

  const CounterTypography = size === 's' ? Caption : Headline;
  const counterLevel = size === 's' ? '1' : '2';

  return (
    <CounterTypography
      {...restProps}
      style={mergeStyle(style, styleProp)}
      Component="span"
      className={classNames(
        tabbarStylesGlobal.tabbarItemIndicatorCounter,
        panelHeaderButtonStylesGlobal.panelHeaderButtonCounter,
        styles.host,
        modeClassNames[mode],
        !!appearance && appearanceClassNames[appearance],
        sizeClassNames[size],
        className,
      )}
      level={counterLevel}
    >
      {children}
    </CounterTypography>
  );
};
