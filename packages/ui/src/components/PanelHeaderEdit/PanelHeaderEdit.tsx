'use client';

import type * as React from 'react';
import {
  Icon24DoneOutline,
  Icon24PenOutline,
  Icon28DoneOutline,
  Icon28EditOutline,
} from '@spaces-ui/icons';
import { usePlatform } from '../../hooks/usePlatform';
import { AdaptiveIconRenderer } from '../AdaptiveIconRenderer/AdaptiveIconRenderer';
import {
  PanelHeaderButton,
  type PanelHeaderButtonProps,
} from '../PanelHeaderButton/PanelHeaderButton';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

export interface PanelHeaderEditProps extends Omit<PanelHeaderButtonProps, 'label' | 'children'> {
  /**
   * Whether edit mode is on.
   */
  isActive?: boolean | undefined;
  /**
   * Button text when edit mode is off. Visually hidden everywhere except iOS.
   */
  editLabel?: string | undefined;
  /**
   * Button text in edit mode, used to leave it. Visually hidden everywhere except iOS.
   */
  doneLabel?: string | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/panel-header#panel-header-edit
 */
export const PanelHeaderEdit = ({
  isActive = false,
  editLabel = 'Edit',
  doneLabel = 'Done',
  ...restProps
}: PanelHeaderEditProps): React.ReactNode => {
  const platform = usePlatform();
  const label = isActive ? doneLabel : editLabel;

  return (
    <PanelHeaderButton
      {...restProps}
      label={platform === 'ios' ? label : label && <VisuallyHidden>{label}</VisuallyHidden>}
    >
      {platform !== 'ios' && (
        <AdaptiveIconRenderer
          IconCompact={isActive ? Icon24DoneOutline : Icon24PenOutline}
          IconRegular={isActive ? Icon28DoneOutline : Icon28EditOutline}
        />
      )}
    </PanelHeaderButton>
  );
};
