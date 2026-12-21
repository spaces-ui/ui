'use client';

import * as React from 'react';
import { useAdaptivityConditionalRender } from '../../hooks/useAdaptivityConditionalRender';

export interface AdaptiveIconRendererProps {
  /**
   * Icon component for the compact size.
   */
  IconCompact: React.ComponentType<{ className?: string }>;
  /**
   * Icon component for the regular size.
   */
  IconRegular: React.ComponentType<{ className?: string }>;
}

/**
 * @since 5.4.0
 * @see https://spaces-ui.github.io/ui/components/adaptive-icon-renderer
 */
export const AdaptiveIconRenderer = ({
  IconCompact,
  IconRegular,
}: AdaptiveIconRendererProps): React.ReactNode => {
  const { density } = useAdaptivityConditionalRender();

  return (
    <React.Fragment>
      {density.compact && <IconCompact className={density.compact.className} />}
      {density.regular && <IconRegular className={density.regular.className} />}
    </React.Fragment>
  );
};
