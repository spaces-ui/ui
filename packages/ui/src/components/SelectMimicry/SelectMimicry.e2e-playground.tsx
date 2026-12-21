import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { withLabel } from '@spaces-ui-e2e/utils';
import { SelectMimicry, type SelectMimicryProps } from './SelectMimicry';

export const SelectMimicryPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          children: [undefined, 'Poland'],
          disabled: [undefined, true],
        },
        {
          // the longest single-word place name in the world
          // https://en.wikipedia.org/wiki/Taumatawhakatangihangakoauauotamateaturipukakapikimaungahoronukupokaiwhenuakitanatahu
          children: [
            withLabel(
              'The summit of the hill where Tamatea, the man with the big knees, who slid, ' +
                'climbed and swallowed mountains, known as the land-swallower, played his flute to his beloved',
              'Long children',
            ),
          ],
          multiline: [undefined, true],
        },
        {
          selectType: ['plain', 'accent'],
          children: ['Poland'],
          $adaptivity: 'y',
        },
        {
          status: ['error', 'valid'],
        },
      ]}
    >
      {(props: SelectMimicryProps) => <SelectMimicry placeholder="Not selected" {...props} />}
    </ComponentPlayground>
  );
};
