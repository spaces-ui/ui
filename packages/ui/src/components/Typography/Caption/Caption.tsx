'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { type HasCaps, Typography, type TypographyProps } from '../Typography';
import { captionClassNames } from './helpers';

export { captionClassNames } from './helpers';

export interface CaptionProps extends TypographyProps, HasCaps {
  /**
   * Heading level (1 to 3).
   */
  level?: '1' | '2' | '3' | undefined;
}

/**
 * Used for small captions.
 *
 * @see https://spaces-ui.github.io/ui/components/typography#caption
 */
export const Caption = ({
  className,
  level = '1',
  caps,
  Component = 'span',
  normalize = true,
  inline = false,
  ...restProps
}: CaptionProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();

  return (
    <Typography
      Component={Component}
      normalize={normalize}
      inline={inline}
      className={classNames(className, captionClassNames(density, level, caps))}
      {...restProps}
    />
  );
};
