'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { Typography, type TypographyProps } from '../Typography';
import styles from './Headline.module.css';

const stylesLevel = {
  '1': styles.level1,
  '2': styles.level2,
};

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export interface HeadlineProps extends TypographyProps {
  /**
   * Heading level (1 to 2).
   */
  level?: '1' | '2' | undefined;
}

/**
 * Used for subheadings.
 *
 * @see https://spaces-ui.github.io/ui/components/typography#headline
 */
export const Headline = ({
  className,
  level = '1',
  Component = 'span',
  normalize = true,
  inline = false,
  ...restProps
}: HeadlineProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();

  return (
    <Typography
      Component={Component}
      normalize={normalize}
      inline={inline}
      className={classNames(
        className,
        density !== 'regular' && densityClassNames[density],
        stylesLevel[level],
      )}
      {...restProps}
    />
  );
};
