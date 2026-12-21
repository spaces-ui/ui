import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Platform } from '../../lib/platform';
import { CustomSelect, type SelectProps } from './CustomSelect';

export const CustomSelectPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          value: [undefined, 1],
          disabled: [undefined, true],
          align: [undefined, 'center', 'right'],
        },
        {
          value: [3],
        },
        {
          selectType: ['plain', 'accent'],
          $adaptivity: 'y',
        },
        {
          status: ['error', 'valid'],
        },
      ]}
    >
      {(props: SelectProps) => (
        <CustomSelect
          placeholder="Not selected"
          {...props}
          accessible
          options={[
            { value: 1, label: 'Poland' },
            { value: 2, label: 'Ukraine' },
            {
              value: 3,
              label: 'United Kingdom of Great Britain and Northern Ireland',
            },
          ]}
        />
      )}
    </ComponentPlayground>
  );
};

export const CustomSelectNoMaxHeightPlayground = (props: ComponentPlaygroundProps) => {
  const isWeb = props.platform === Platform.WEB;
  return (
    <ComponentPlayground {...props} propSets={[{ noMaxHeight: [true] }]}>
      {(props: SelectProps) => (
        <div
          style={{
            height: isWeb ? 330 : 370,
            width: isWeb ? 300 : undefined,
          }}
        >
          <CustomSelect
            placeholder="Not selected"
            slotProps={{
              input: {
                'data-testid': 'target-select',
              },
            }}
            {...props}
            accessible
            options={[
              { value: 1, label: "Harry Potter and the Philosopher's Stone" },
              { value: 2, label: 'Harry Potter and the Chamber of Secrets' },
              {
                value: 3,
                label: 'Harry Potter and the Prisoner of Azkaban',
              },
              { value: 4, label: 'Harry Potter and the Goblet of Fire' },
              { value: 5, label: 'Harry Potter and the Order of the Phoenix' },
              { value: 6, label: 'Harry Potter and the Half-Blood Prince' },
              { value: 6, label: 'Harry Potter and the Deathly Hallows' },
            ]}
          />
        </div>
      )}
    </ComponentPlayground>
  );
};

export const CustomSelectOptionScrollPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground {...props} propSets={[{ value: [7], forceDropdownPortal: [false] }]}>
      {(props: SelectProps) => (
        <div style={{ height: 200 }}>
          <CustomSelect
            slotProps={{
              input: {
                'data-testid': 'target-select',
              },
            }}
            {...props}
            accessible
            options={[
              { value: 1, label: "Harry Potter and the Philosopher's Stone" },
              { value: 2, label: 'Harry Potter and the Chamber of Secrets' },
              {
                value: 3,
                label: 'Harry Potter and the Prisoner of Azkaban',
              },
              { value: 4, label: 'Harry Potter and the Goblet of Fire' },
              { value: 5, label: 'Harry Potter and the Order of the Phoenix' },
              { value: 6, label: 'Harry Potter and the Half-Blood Prince' },
              { value: 7, label: 'Harry Potter and the Deathly Hallows' },
            ]}
          />
        </div>
      )}
    </ComponentPlayground>
  );
};
