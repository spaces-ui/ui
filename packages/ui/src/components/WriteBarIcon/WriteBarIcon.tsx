'use client';

import type * as React from 'react';
import {
  Icon24Attach,
  Icon24CheckCircleOutline,
  Icon24Send,
  Icon28AddCircleOutline,
  Icon28AttachOutline,
  Icon28CheckCircleOutline,
  Icon28Send,
  Icon48WritebarDone,
  Icon48WritebarSend,
} from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { usePlatform } from '../../hooks/usePlatform';
import { hasAccessibleName } from '../../lib/accessibility';
import { COMMON_WARNINGS, warnOnce } from '../../lib/warnOnce';
import { AdaptiveIconRenderer } from '../AdaptiveIconRenderer/AdaptiveIconRenderer';
import { Counter } from '../Counter/Counter';
import { Tappable } from '../Tappable/Tappable';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import styles from './WriteBarIcon.module.css';

const predefinedLabel = {
  attach: 'Attach a file',
  send: 'Send',
  done: 'Done',
};

export interface WriteBarIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Preset button types in WriteBar that set the icon and button text depending on the platform.
   * If a valid value is passed for this prop, `children` are ignored and `label` defaults to English text.
   *
   * Valid values:
   * - `attach` – attach icon, default text "Attach a file";
   * - `send` – send icon, default text "Send";
   * - `done` – send icon in edit mode, default text "Done".
   */
  mode?: 'attach' | 'send' | 'done' | undefined;
  /**
   * Counter value for the button. For example, the number of attached files.
   */
  count?: number | undefined;
  /**
   * Button text. Required for assistive technologies.
   */
  label?: string | undefined;
}

const warn = warnOnce('WriteBarIcon');

/**
 * @see https://spaces-ui.github.io/ui/components/write-bar#write-bar-icon
 */
export const WriteBarIcon = ({
  mode,
  children,
  count,
  label: labelProp,
  ...restProps
}: WriteBarIconProps): React.ReactNode => {
  const platform = usePlatform();

  let predefinedIcons;

  switch (mode) {
    case 'attach':
      predefinedIcons = {
        IconCompact: platform === 'ios' ? Icon28AddCircleOutline : Icon24Attach,
        IconRegular: platform === 'ios' ? Icon28AddCircleOutline : Icon28AttachOutline,
      };
      break;

    case 'send':
      predefinedIcons = {
        IconCompact: platform === 'ios' ? Icon48WritebarSend : Icon24Send,
        IconRegular: platform === 'ios' ? Icon48WritebarSend : Icon28Send,
      };
      break;

    case 'done':
      predefinedIcons = {
        IconCompact: platform === 'ios' ? Icon48WritebarDone : Icon24CheckCircleOutline,
        IconRegular: platform === 'ios' ? Icon48WritebarDone : Icon28CheckCircleOutline,
      };
      break;

    default:
      break;
  }

  const label = labelProp ?? (mode && predefinedLabel[mode]);

  if (process.env.NODE_ENV === 'development') {
    /* istanbul ignore next: a dev mode check; hasAccessibleName() is tested in lib/accessibility.test.tsx */
    const isAccessible = hasAccessibleName({
      children: [children, label],
      ...restProps,
    });

    if (!isAccessible) {
      warn(COMMON_WARNINGS.a11y['button-name'], 'error');
    }
  }

  return (
    <Tappable
      Component="button"
      hasHover={false}
      activeMode={styles.active}
      baseClassName={classNames(
        styles.host,
        platform === 'ios' && styles.ios,
        mode === 'send' && styles.modeSend,
        mode === 'done' && styles.modeDone,
      )}
      {...restProps}
    >
      <span className={styles.in}>
        {label && <VisuallyHidden>{label}</VisuallyHidden>}
        {predefinedIcons ? <AdaptiveIconRenderer {...predefinedIcons} /> : children}
      </span>
      {hasReactNode(count) && (
        <Counter className={styles.counter} size="s">
          {count}
        </Counter>
      )}
    </Tappable>
  );
};
