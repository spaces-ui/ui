import { describe } from 'vitest';
import { baselineComponent } from '../../testing/utils';
import { PlatformProvider } from '../PlatformProvider/PlatformProvider';
import { Select } from './Select';

describe('Select', () => {
  baselineComponent((props) => (
    <PlatformProvider value="web">
      <label htmlFor="select-id">Select an option</label>
      <Select id="select-id" options={[]} {...props} />
    </PlatformProvider>
  ));
});
