'use client';

import { classNames } from '@spaces-ui/utils';
import { useAdaptivity } from '../../../hooks/useAdaptivity';
import { type HasCaps, Typography, type TypographyProps } from '../Typography';
import { footnoteClassNames } from './helpers';

export { footnoteClassNames } from './helpers';

export interface FootnoteProps extends TypographyProps, HasCaps {}

/**
 * Used for main captions.
 *
 * @see https://spaces-ui.github.io/ui/components/typography#footnote
 */
export const Footnote = ({
  className,
  caps,
  Component = 'span',
  normalize = true,
  inline = false,
  ...restProps
}: FootnoteProps): React.ReactNode => {
  const { density = 'none' } = useAdaptivity();

  return (
    <Typography
      Component={Component}
      normalize={normalize}
      inline={inline}
      className={classNames(className, footnoteClassNames(density, caps))}
      {...restProps}
    />
  );
};
