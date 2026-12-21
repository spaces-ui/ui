import type * as React from 'react';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { withLabel } from '@spaces-ui-e2e/utils';
import { Cell } from '../Cell/Cell';
import { CellButton } from '../CellButton/CellButton';
import { Checkbox } from '../Checkbox/Checkbox';
import { Input } from '../Input/Input';
import { Radio } from '../Radio/Radio';
import { RichCell } from '../RichCell/RichCell';
import { SimpleCell } from '../SimpleCell/SimpleCell';
import { FormItem, type FormItemProps } from './FormItem';

export const FormItemPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          top: [undefined, 'Top'],
          bottom: [undefined, 'Bottom'],
          removable: [undefined, true],
          children: [<Input key={0} aria-labelledby="bottom-id" placeholder="Enter your value" />],
          bottomId: ['bottom-id'],
        },
        {
          top: [
            withLabel(
              'At the top there is a rather long label with lots of similar words to make the text overflow',
              'Long top text',
            ),
          ],
          topMultiline: [undefined, true],
          children: [<Input key={0} placeholder="Enter your value" />],
        },
        {
          children: [
            <CellButton key="cellbtn">CellButton</CellButton>,
            <Checkbox key="checkbox">Checkbox</Checkbox>,
            <Radio key="radio">Radio</Radio>,
            <RichCell key="rcell">RichCell</RichCell>,
            <SimpleCell key="scell">SimpleCell</SimpleCell>,
            <Cell draggable key="drag">
              Cell draggable
            </Cell>,
            <Cell draggable mode="removable" key="dragrem">
              Cell draggable removable
            </Cell>,
            <Cell draggable mode="selectable" key="dragsel">
              Cell draggable selectable
            </Cell>,
            <Cell mode="removable" key="rem">
              Cell removable
            </Cell>,
            <Cell mode="selectable" key="sel">
              Cell selectable
            </Cell>,
          ],
        },
        {
          top: ['Top'],
          bottom: ['Bottom'],
          bottomId: ['bottom-id'],
          removable: ['indent'],
          children: [<Input key={0} aria-labelledby="bottom-id" placeholder="Enter your value" />],
        },
        {
          top: ['Top'],
          children: [<Input key={0} placeholder="Enter your value" />],
          required: [true],
        },
        {
          noPadding: [true],
          removable: [undefined, true],
          children: [<Input key={0} placeholder="Enter your value" />],
        },
      ]}
    >
      {(props: FormItemProps) => (
        <FormItem {...props} style={{ maxWidth: '300px', boxSizing: 'content-box' }} />
      )}
    </ComponentPlayground>
  );
};

interface FormItemTopAsideProps extends FormItemProps {
  topLabel?: React.ReactNode | undefined;
  topAside?: React.ReactNode | undefined;
}

export const FormItemTopAsidePlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          topLabel: [
            <FormItem.TopLabel key="1">
              Additional information with a fairly long description
            </FormItem.TopLabel>,
            undefined,
          ],
          topAside: [
            <FormItem.TopAside key="0">0/100</FormItem.TopAside>,
            <FormItem.TopAside key="1">Side content takes priority</FormItem.TopAside>,
          ],
          children: [<Input key={0} placeholder="Enter your value" />],
        },
        {
          topMultiline: [true],
          topLabel: [
            <FormItem.TopLabel key="0">
              Additional information with a fairly long description
            </FormItem.TopLabel>,
          ],
          topAside: [<FormItem.TopAside key="0">0/100</FormItem.TopAside>],
          children: [<Input key={0} placeholder="Enter your value" />],
        },
      ]}
    >
      {({ topLabel, topAside, ...props }: FormItemTopAsideProps) => (
        <FormItem
          {...props}
          top={
            <FormItem.Top>
              {topLabel}
              {topAside}
            </FormItem.Top>
          }
          style={{ maxWidth: '300px', boxSizing: 'content-box' }}
        />
      )}
    </ComponentPlayground>
  );
};
