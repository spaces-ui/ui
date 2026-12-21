import type * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import type { CSSCustomProperties } from '../../types';
import { RootComponent, type RootComponentProps } from '../RootComponent/RootComponent';
import styles from './AspectRatio.module.css';

export interface AspectRatioProps extends Omit<RootComponentProps<HTMLElement>, 'baseClassName'> {
  /**
   * `className` for the component.
   */
  className?: string | undefined;
  /**
   * By default, the nested content stretches to fill the whole block.
   */
  mode?: 'stretch' | 'none' | undefined;
  /**
   * For example:
   * - as a number: 16 / 9, 4 / 3, 1920 / 1080,
   * - as a css variable: `var(--css-aspect-ratio-var)`
   * - as a complex expression: `calc(<some calculations>)`.
   */
  ratio: number | string;
}

/**
 * `AspectRatio` keeps a constant width-to-height ratio.
 * It can be used to show images, maps, videos and other media.

 * @since 5.5.0
 * @see https://spaces-ui.github.io/ui/components/aspect-ratio
 */
export function AspectRatio({
  ratio,
  mode = 'stretch',
  ...restProps
}: AspectRatioProps): React.JSX.Element {
  const style: React.CSSProperties & CSSCustomProperties = {
    '--spaces_internal--aspect_ratio': typeof ratio === 'number' ? String(ratio) : ratio,
  };

  return (
    <RootComponent
      baseClassName={classNames(styles.host, mode === 'stretch' && styles.modeStretch)}
      baseStyle={style}
      {...restProps}
    />
  );
}
