'use client';

import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import {
  AdaptiveIconRenderer,
  type AdaptiveIconRendererProps,
} from '../AdaptiveIconRenderer/AdaptiveIconRenderer';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { getRoundedClassName } from './helpers';
import styles from './ToolButton.module.css';

export { getRoundedClassName } from './helpers';

const stylesMode = {
  primary: styles.modePrimary,
  secondary: styles.modeSecondary,
  tertiary: styles.modeTertiary,
  outline: styles.modeOutline,
};

const stylesAppearance = {
  accent: styles.appearanceAccent,
  neutral: styles.appearanceNeutral,
};

const stylesDirection = {
  row: styles.directionRow,
  column: styles.directionColumn,
};

const densityClassNames = {
  none: styles.densityNone,
  regular: styles.densityRegular,
};

export interface ToolButtonProps extends TappableOmitProps, AdaptiveIconRendererProps {
  /**
   * Display mode of the component.
   */
  mode?: 'primary' | 'secondary' | 'tertiary' | 'outline' | undefined;
  /**
   * Component appearance.
   */
  appearance?: 'accent' | 'neutral' | undefined;
  /**
   * Content direction.
   */
  direction?: 'row' | 'column' | undefined;
  /**
   * Sets a `50%` radius for the container.
   *
   * > Note: ignored with `direction="column"` if `children` is passed.
   */
  rounded?: boolean | undefined;
}

/**
 * Buttons used to invoke a tool, insert attachments or
 * format text. They can be used as one-off action buttons
 * or to toggle a mode.
 *
 * @see https://spaces-ui.github.io/ui/components/tool-button
 */
export const ToolButton = ({
  mode = 'primary',
  appearance = 'accent',
  direction = 'row',
  children,
  IconCompact,
  IconRegular,
  rounded,
  ...restProps
}: ToolButtonProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();
  const hasChildren = hasReactNode(children);

  return (
    <Tappable
      hoverMode={styles.hover}
      activeMode={styles.active}
      Component={restProps.href ? 'a' : 'button'}
      focusVisibleMode="outside"
      baseClassName={classNames(
        styles.host,
        rounded && getRoundedClassName(direction, hasChildren),
        hasChildren && direction === 'row' && styles.withFakeEndIcon,
        stylesMode[mode],
        stylesAppearance[appearance],
        stylesDirection[direction],
        density !== 'compact' && densityClassNames[density],
      )}
      {...restProps}
    >
      <AdaptiveIconRenderer IconCompact={IconCompact} IconRegular={IconRegular} />
      {hasChildren && <span className={styles.text}>{children}</span>}
    </Tappable>
  );
};
