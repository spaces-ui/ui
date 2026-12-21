'use client';

import type * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { usePlatform } from '../../hooks/usePlatform';
import type { HasComponent } from '../../types';
import { Chevron } from '../SimpleCell/Chevron/Chevron';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Headline } from '../Typography/Headline/Headline';
import { Subhead } from '../Typography/Subhead/Subhead';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './CellButton.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export const appearanceClassNames = {
  accent: styles.appearanceAccent,
  neutral: styles.appearanceNeutral,
  negative: styles.appearanceNegative,
};

interface CellButtonOwnProps extends HasComponent {
  /**
   * An icon 28 or `<Avatar size={28|32|40|48|72} />`.
   */
  before?: React.ReactNode | undefined;
  /**
   * An icon 12 or `<Badge />`. Added to the left of the `children` text.
   */
  badgeBeforeTitle?: React.ReactNode | undefined;
  /**
   * An icon 12 or `<Badge />`. Added to the right of the `children` text.
   */
  badgeAfterTitle?: React.ReactNode | undefined;
  /**
   * An icon 12. Added to the left of the `subtitle` text.
   */
  badgeBeforeSubtitle?: React.ReactNode | undefined;
  /**
   * An icon 12. Added to the right of the `subtitle` text.
   */
  badgeAfterSubtitle?: React.ReactNode | undefined;
  /**
   * Container for text to the right of `children`.
   */
  indicator?: React.ReactNode | undefined;
  /**
   * Extra line of text above `children`.
   */
  overTitle?: React.ReactNode | undefined;
  /**
   * Extra line of text below `children`.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * Extra line of text below `children` and `subtitle`.
   */
  extraSubtitle?: React.ReactNode | undefined;
  /**
   * An icon 24|28 or `<Switch />`. Placed to the right of `indicator`.
   */
  after?: React.ReactNode | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Controls visibility of the chevron icon `›`.
   *
   * - `auto` - adds a chevron on the right only on the `ios` platform;
   * - `always` - always shows the chevron.
   */
  chevron?: 'auto' | 'always' | undefined;
  /**
   * Chevron size.
   */
  chevronSize?: 's' | 'm' | undefined;
  /**
   * Enables multiline mode for the text.
   */
  multiline?: boolean | undefined;
  /**
   * > `centered` mode overrides the token for the `"accent"` theme.
   */
  appearance?: 'accent' | 'neutral' | 'negative' | undefined;
  /**
   * Centers the component content.
   */
  centered?: boolean | undefined;
}

export interface CellButtonProps extends CellButtonOwnProps, TappableOmitProps {}

/**
 * @see https://spaces-ui.github.io/ui/components/cell-button
 */
export const CellButton = ({
  badgeBeforeTitle,
  badgeAfterTitle,
  badgeBeforeSubtitle,
  badgeAfterSubtitle,
  before,
  indicator,
  children,
  after,
  chevron,
  multiline,
  overTitle,
  subtitle,
  extraSubtitle,
  chevronSize = 'm',
  centered = false,
  appearance = 'accent',
  ...restProps
}: CellButtonProps): React.ReactNode => {
  const platform = usePlatform();

  const hasChevron = chevron === 'always' || (chevron === 'auto' && platform === 'ios');

  const hasAfter = hasReactNode(after) || hasChevron;
  const { density = 'none' } = useAdaptivity();

  return (
    <Tappable
      {...restProps}
      baseClassName={classNames(
        styles.host,
        stylesFormItemGlobal.formItemChildHostNested,
        stylesFormItemGlobal.formItemChildHostContentBox,
        stylesFormItemGlobal.formItemChildHostFullWidth,
        restProps.disabled && styles.disabled,
        density !== 'regular' && densityClassNames[density],
        multiline && styles.mult,
        appearanceClassNames[appearance],
        centered && styles.centered,
      )}
    >
      <div className={styles.before}>{before}</div>
      <div className={styles.middle}>
        {overTitle && (
          <Subhead Component="span" className={classNames(styles.text, styles.overTitle)}>
            {overTitle}
            <VisuallyHidden>&nbsp;</VisuallyHidden>
          </Subhead>
        )}
        <div className={styles.content}>
          {badgeBeforeTitle && <span className={styles.badge}>{badgeBeforeTitle}</span>}
          <Headline Component="span" className={styles.children} weight="3">
            {children}
            <VisuallyHidden>&nbsp;</VisuallyHidden>
          </Headline>
          {hasReactNode(badgeAfterTitle) && <span className={styles.badge}>{badgeAfterTitle}</span>}
        </div>
        {subtitle && (
          <div className={styles.content}>
            {badgeBeforeSubtitle && <span className={styles.badge}>{badgeBeforeSubtitle}</span>}
            <Footnote normalize={false} className={classNames(styles.text, styles.subtitle)}>
              {subtitle}
              <VisuallyHidden>&nbsp;</VisuallyHidden>
            </Footnote>
            {badgeAfterSubtitle && <span className={styles.badge}>{badgeAfterSubtitle}</span>}
          </div>
        )}
        {extraSubtitle && (
          <Footnote className={classNames(styles.text, styles.extraSubtitle)}>
            {extraSubtitle}
            <VisuallyHidden>&nbsp;</VisuallyHidden>
          </Footnote>
        )}
      </div>
      {hasReactNode(indicator) && (
        <Headline Component="span" weight="3" className={styles.indicator}>
          {indicator}
        </Headline>
      )}
      {hasAfter && (
        <div className={styles.after}>
          {after}
          {hasChevron && <Chevron size={chevronSize} />}
        </div>
      )}
    </Tappable>
  );
};
