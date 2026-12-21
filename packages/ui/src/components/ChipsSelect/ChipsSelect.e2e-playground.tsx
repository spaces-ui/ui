import { Icon16Clear } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import type { ChipOption } from '../ChipsInputBase/types';
import { ChipsSelect, type ChipsSelectProps } from './ChipsSelect';

export const ChipsSelectPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          value: [
            [],
            [
              { value: '1', label: 'Arctic Monkeys' },
              { value: '2', label: 'Animals' },
            ],
          ],
          before: [undefined, <Icon16Clear key="icon-16-clear" />],
          disabled: [undefined, true],
        },
        {
          value: [
            [{ value: '2', label: 'Animals' }],
            [
              { value: '1', label: 'Arctic Monkeys' },
              { value: '2', label: 'Depeche Mode' },
            ],
            [],
          ],
          inputValue: ['Other'],
        },
        {
          status: ['error', 'valid'],
        },
      ]}
    >
      {(props: ChipsSelectProps<ChipOption>) => (
        <ChipsSelect {...props} placeholder="Enter a name and press Enter" />
      )}
    </ComponentPlayground>
  );
};

export const ChipsSelectWithDropdownPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground {...props}>
      {(props: ChipsSelectProps<ChipOption>) => (
        <div style={{ height: 300 }}>
          <ChipsSelect
            {...props}
            placeholder="Enter a name and press Enter"
            value={[
              { value: '1', label: 'Arctic Monkeys' },
              { value: '2', label: 'Animals' },
            ]}
            options={[
              {
                value: 'Animals',
                label: 'Animals',
              },
              {
                value: 'Arctic Monkeys',
                label: 'Arctic Monkeys',
              },
            ]}
          />
        </div>
      )}
    </ComponentPlayground>
  );
};
