import { Icon12Lock } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
  TEST_CLASS_NAMES,
} from '@spaces-ui-e2e/playground-helpers';
import { Checkbox, type CheckboxProps } from './Checkbox';

const baseRender = (props: CheckboxProps) => <Checkbox {...props} />;

export const CheckboxPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          children: ['label'],
          checked: [false, true],
          disabled: [undefined, true],
          $adaptivity: 'y',
        },
        {
          children: ['label'],
          indeterminate: [true],
          disabled: [undefined, true],
          $adaptivity: 'y',
        },
        {
          noPadding: [false, true],
        },
      ]}
    >
      {baseRender}
    </ComponentPlayground>
  );
};

export const CheckboxSizesAndDescriptionPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          description: [undefined, 'Description'],
          titleAfter: [undefined, <Icon12Lock key="icon" />],
          children: [
            <div key="text-without-ellipsis">Looooooooooooooooooooooooooooooong text</div>,
            <div key="text-with-ellipsis" className={TEST_CLASS_NAMES.TEXT_ELLIPSIS}>
              Looooooooooooooooooooooooooooooong text
            </div>,
          ],
        },
      ]}
    >
      {baseRender}
    </ComponentPlayground>
  );
};

export const CheckboxSimplePlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          checked: [undefined, true],
          disabled: [undefined, true],
          $adaptivity: 'y',
        },
        {
          indeterminate: [true],
          disabled: [undefined, true],
          $adaptivity: 'y',
        },
      ]}
    >
      {baseRender}
    </ComponentPlayground>
  );
};
