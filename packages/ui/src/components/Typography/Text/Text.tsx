'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { Typography, type TypographyProps } from '../Typography';
import styles from './Text.module.css';

const densityClassNames = {
  none: styles.densityNone,
  compact: styles.densityCompact,
};

export type TextProps = TypographyProps;

/**
 * Main body text.
 *
 * @see https://spaces-ui.github.io/ui/components/typography#text
 */
export const Text = ({
  className,
  Component = 'span',
  normalize = true,
  inline = false,
  ...restProps
}: TextProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();

  return (
    <Typography
      Component={Component}
      normalize={normalize}
      inline={inline}
      className={classNames(
        className,
        styles.host,
        density !== 'regular' && densityClassNames[density],
      )}
      {...restProps}
    />
  );
};
