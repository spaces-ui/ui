'use client';

import type * as React from 'react';
import { Icon16Dropdown } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import type { HasChildren, HasComponent } from '../../types';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Caption } from '../Typography/Caption/Caption';
import { Subhead } from '../Typography/Subhead/Subhead';
import styles from './SubnavigationButton.module.css';

const appearanceStyles = {
  accent: styles.appearanceAccent,
  neutral: styles.appearanceNeutral,
};

const modeStyles = {
  primary: styles.modePrimary,
  secondary: styles.modeSecondary,
  outline: styles.modeOutline,
  tertiary: styles.modeTertiary,
};

const sizeStyles = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
};

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface SubnavigationButtonProps extends Omit<TappableOmitProps, 'size'> {
  /**
   * Button style.
   */
  mode?: 'primary' | 'secondary' | 'outline' | 'tertiary' | undefined;
  /**
   * Button appearance type.
   */
  appearance?: 'accent' | 'neutral' | undefined;
  /**
   * Button size.
   */
  size?: 's' | 'm' | 'l' | undefined;
  /**
   * Selected state.
   */
  selected?: boolean | undefined;
  /**
   * Font size. Use this prop to adjust the font size of buttons in `<SubnavigationBar fixed />`.
   */
  textLevel?: '1' | '2' | '3' | undefined;
  /**
   * Only size 24 icons are recommended.
   */
  before?: React.ReactNode | undefined;
  /**
   * Only `<Counter size="s" />` or `<Badge />` are recommended.
   */
  after?: React.ReactNode | undefined;
  /**
   * Whether to show the `"chevron"` icon.
   */
  chevron?: boolean | undefined;
}

type SubnavigationButtonTypographyProps = Pick<
  SubnavigationButtonProps,
  'textLevel' | 'className'
> &
  HasComponent &
  HasChildren;

const SubnavigationButtonTypography = ({
  textLevel,
  ...restProps
}: SubnavigationButtonTypographyProps) => {
  if (textLevel === '1') {
    return <Subhead {...restProps} />;
  }

  return <Caption level={textLevel === '2' ? '1' : '2'} {...restProps} />;
};

/**
 * @see https://spaces-ui.github.io/ui/components/subnavigation-bar#subnavigation-button
 */
export const SubnavigationButton = ({
  mode = 'primary',
  appearance = 'accent',
  size = 'm',
  selected,
  textLevel = '1',
  before,
  after,
  chevron,
  children,
  ...restProps
}: SubnavigationButtonProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();

  return (
    <Tappable
      hasActive={false}
      focusVisibleMode="outside"
      {...restProps}
      baseClassName={classNames(
        styles.host,
        sizeStyles[size],
        modeStyles[mode],
        appearanceStyles[appearance],
        selected && styles.selected,
        density !== 'regular' && densityClassNames[density],
        restProps.disabled && styles.disabled,
      )}
    >
      <span className={styles.in}>
        {before && <span className={styles.before}>{before}</span>}
        <SubnavigationButtonTypography
          textLevel={textLevel}
          className={styles.label}
          Component="span"
        >
          {children}
        </SubnavigationButtonTypography>
        {after && <span className={styles.after}>{after}</span>}
        {chevron && <Icon16Dropdown className={styles.chevronIcon} />}
      </span>
    </Tappable>
  );
};
