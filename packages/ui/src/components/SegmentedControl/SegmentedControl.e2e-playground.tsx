import { Icon24Globe, Icon24LogoFacebook, Icon24LogoGoogle } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import {
  SegmentedControl,
  type SegmentedControlOptionInterface,
  type SegmentedControlProps,
} from './SegmentedControl';

type OptionFn = (label: string) => SegmentedControlOptionInterface;
const optionFn: OptionFn = (label: string) => ({ label, value: label });

export const SegmentedControlPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          options: [
            [optionFn('web'), optionFn('mail')],
            [optionFn('web'), optionFn('mail'), optionFn('fb')],
            [
              { label: <Icon24Globe />, value: 'web' },
              { label: <Icon24LogoFacebook />, value: 'fb' },
              { label: <Icon24LogoGoogle />, value: 'google' },
            ],
          ],
        },
        {
          options: [[optionFn('web'), optionFn('mail')]],
          size: ['m', 'l'],
          $adaptivity: 'y',
        },
        {
          options: [
            [
              { label: 'web', before: <Icon24Globe />, value: 'web' },
              { label: 'fb', before: <Icon24LogoFacebook />, value: 'fb' },
              { label: 'google', before: <Icon24LogoGoogle />, value: 'google' },
            ],
          ],
          defaultValue: ['fb'],
          $direction: true,
        },
      ]}
    >
      {(props: SegmentedControlProps) => <SegmentedControl {...props} />}
    </ComponentPlayground>
  );
};
