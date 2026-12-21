import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { NativeSelect, type NativeSelectProps } from './NativeSelect';

export const NativeSelectPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          value: [undefined, 'm'],
          disabled: [undefined, true],
          align: [undefined, 'center', 'right'],
        },
        {
          $adaptivity: 'y',
        },
        {
          placeholder: [undefined, 'placeholder'],
          value: ['', 'm'],
        },
        {
          // the longest single-word place name in the world
          // https://en.wikipedia.org/wiki/Taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu
          value: ['th'],
          multiline: [undefined, true],
        },
        {
          status: ['error', 'valid'],
        },
        {
          selectType: ['plain', 'accent'],
        },
      ]}
    >
      {(props: NativeSelectProps) => (
        <NativeSelect placeholder="Not selected" {...props}>
          <option value="m">Male</option>
          <option value="f">Female</option>
          <option value="th">
            The summit where Tamatea, the man with the big knees, the climber of mountains, the
            land-swallower who travelled about, played his flute to his loved one
          </option>
        </NativeSelect>
      )}
    </ComponentPlayground>
  );
};
