import { Icon12Add } from '@spaces-ui/icons';
import { noop } from '@spaces-ui/utils';
import { describe } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { ModalOutsideButton } from './ModalOutsideButton';

describe('ModalOutsideButton', () => {
  baselineComponent((props) => (
    <ModalOutsideButton aria-label="More" onClick={noop} {...props}>
      <Icon12Add />
    </ModalOutsideButton>
  ));
});
