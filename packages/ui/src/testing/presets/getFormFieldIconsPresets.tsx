'use client';

import { Icon16Clear, Icon28MessageOutline } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import { IconButton } from '../../components/IconButton/IconButton';
import { createFieldWithPresets } from './createFieldWithPresets';

export const getFormFieldIconsPresets = () => {
  return createFieldWithPresets({
    iconSizes: ['12', '16', '20', '24', '28'],
    additionalPresets: {
      MessageButton: (
        <IconButton onClick={noop} label="Messages">
          <Icon28MessageOutline />
        </IconButton>
      ),
      DeleteIconButton: (
        <IconButton onClick={noop} label="Clear">
          <Icon16Clear />
        </IconButton>
      ),
    },
  });
};
