'use client';

import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { warnOnce } from '../../lib/warnOnce';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Subhead } from '../Typography/Subhead/Subhead';
import { RichCellIcon } from './RichCellIcon/RichCellIcon';
import styles from './RichCell.module.css';
import stylesFormItemGlobal from '../FormItem/FormItem.global.module.css';

const warn = warnOnce('RichCell');

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

const alignAfterClassNames = {
  start: styles.alignAfterStart,
  center: styles.alignAfterCenter,
  end: styles.alignAfterEnd,
};

const alignBeforeClassNames = {
  start: styles.alignBeforeStart,
  center: styles.alignBeforeCenter,
  end: styles.alignBeforeEnd,
};

const alignContentClassNames = {
  start: styles.contentAlignStart,
  center: styles.contentAlignCenter,
  end: styles.contentAlignEnd,
};

type Align = 'start' | 'center' | 'end';

export interface RichCellProps extends TappableOmitProps {
  /**
   * Container for text above `children`.
   */
  overTitle?: React.ReactNode | undefined;
  /**
   * Container for text below `children`.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * Container for text below `subtitle`.
   */
  extraSubtitle?: React.ReactNode | undefined;
  /**
   * Container for content below `caption`. For example `<UsersStack size="m" />`.
   */
  bottom?: React.ReactNode | undefined;
  /**
   * Action buttons. Takes [`Button`](https://spaces-ui.github.io/ui/components/button) with:
   *
   * - `mode="primary" size="s"`
   * - `mode="secondary" size="s"`.
   *
   * For a set of buttons, use [`ButtonGroup`](https://spaces-ui.github.io/ui/components/button-group) with:
   *
   * - `mode="horizontal" gap="s" stretched`.
   */
  actions?: React.ReactNode | undefined;
  /**
   * `<Avatar size={40|48|72} />`.
   */
  before?: React.ReactNode | undefined;
  /**
   * An icon 28 or text after the central content.
   */
  after?: React.ReactNode | undefined;
  /**
   * Text below `after`.
   *
   * @deprecated Will be removed in a future major version.
   * Use the `submeta` prop instead.
   */
  afterCaption?: React.ReactNode | undefined;
  /**
   * Text after the main content.
   */
  meta?: React.ReactNode | undefined;
  /**
   * Text below `meta`.
   */
  submeta?: React.ReactNode | undefined;
  /**
   * Vertical alignment of the before component.
   */
  beforeAlign?: Align | undefined;
  /**
   * Vertical alignment of the central content.
   */
  contentAlign?: Align | undefined;
  /**
   * Vertical alignment of the after component.
   *
   * > Works only for `after` and `afterCaption`.
   */
  afterAlign?: Align | undefined;
  /**
   * Disables interaction with the component. Removes the press animation.
   */
  disabled?: boolean | undefined;
  /**
   * Enables multiline mode for `subhead`, `children`, `text` and `caption`.
   */
  multiline?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/rich-cell
 */
export const RichCell: React.FC<RichCellProps> & {
  Icon: typeof RichCellIcon;
} = ({
  overTitle,
  children,
  subtitle,
  extraSubtitle,
  before,
  after,
  afterCaption,
  bottom,
  actions,
  multiline,
  beforeAlign = 'start',
  contentAlign = 'start',
  afterAlign = 'start',
  meta,
  submeta,
  ...restProps
}: RichCellProps) => {
  const { density = 'none' } = useAdaptivity();

  /* istanbul ignore if: not covered by tests */
  if (process.env.NODE_ENV === 'development' && afterCaption) {
    warn(
      'The `afterCaption` prop is deprecated and will be removed in a future major version, use `submeta`',
    );
  }

  return (
    <Tappable
      {...restProps}
      baseClassName={classNames(
        styles.host,
        stylesFormItemGlobal.formItemChildHostInlineOnly,
        !multiline && styles.textEllipsis,
        density !== 'regular' && densityClassNames[density],
        (after || afterCaption) && alignAfterClassNames[afterAlign],
        before && alignBeforeClassNames[beforeAlign],
        alignContentClassNames[contentAlign],
      )}
    >
      {before && <div className={styles.before}>{before}</div>}
      <div className={styles.in}>
        <div className={styles.content}>
          <div className={styles.contentBefore}>
            {overTitle && (
              <Subhead Component="div" className={styles.overTitle}>
                {overTitle}
              </Subhead>
            )}
            <div className={styles.children}>{children}</div>
            {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
            {extraSubtitle && (
              <Subhead Component="div" className={styles.extraSubtitle}>
                {extraSubtitle}
              </Subhead>
            )}
          </div>
          {(meta || submeta) && (
            <div className={styles.contentMeta}>
              {meta && <div className={styles.afterChildren}>{meta}</div>}
              {submeta && <div className={styles.afterCaption}>{submeta}</div>}
            </div>
          )}
        </div>
        {bottom && <div className={styles.bottom}>{bottom}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {(after || afterCaption) && (
        <div className={styles.contentAfter}>
          {after && <div className={styles.afterChildren}>{after}</div>}
          {afterCaption && <div className={styles.afterCaption}>{afterCaption}</div>}
        </div>
      )}
    </Tappable>
  );
};

RichCell.Icon = RichCellIcon;
