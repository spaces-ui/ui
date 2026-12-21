import * as React from 'react';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { AdaptivityProvider } from '../AdaptivityProvider/AdaptivityProvider';
import { ChipsInput } from '../ChipsInput/ChipsInput';
import { ChipsSelect } from '../ChipsSelect/ChipsSelect';
import { CustomSelect } from '../CustomSelect/CustomSelect';
import { DateInput } from '../DateInput/DateInput';
import { FormItem } from '../FormItem/FormItem';
import { Input } from '../Input/Input';
import { NativeSelect } from '../NativeSelect/NativeSelect';
import { Select } from '../Select/Select';
import { FormLayoutGroup, type FormLayoutGroupProps } from './FormLayoutGroup';

const chips = [
  {
    value: 'chip',
    label: 'chip',
  },
];

export const FormLayoutGroupPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['horizontal', 'vertical'],
          children: [
            <React.Fragment key="">
              <FormItem htmlFor="inputOne">
                <Input id="inputOne" />
              </FormItem>
              <FormItem htmlFor="inputTwo">
                <Input id="inputTwo" />
              </FormItem>
            </React.Fragment>,
          ],
        },
        {
          mode: ['vertical'],
          children: [
            <React.Fragment key="">
              <FormItem htmlFor="inputOne">
                <Input id="inputOne" />
              </FormItem>
              <FormLayoutGroup mode="horizontal">
                <FormItem htmlFor="inputTwo">
                  <Input id="inputTwo" />
                </FormItem>
                <FormItem htmlFor="inputThree">
                  <Input id="inputThree" />
                </FormItem>
              </FormLayoutGroup>
            </React.Fragment>,
          ],
        },
        {
          mode: ['horizontal'],
          removable: [true],
          children: [
            <React.Fragment key="">
              <FormItem htmlFor="inputOne">
                <Input id="inputOne" />
              </FormItem>
              <FormItem htmlFor="inputTwo">
                <Input id="inputTwo" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="">
              <FormItem htmlFor="top" top="Top">
                <Input id="top" />
              </FormItem>
              <FormItem htmlFor="topToo" top="Me too">
                <Input id="topToo" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="">
              <FormItem
                htmlFor="tooLongTop"
                top="A very long label on top, bursting at the seams. So long that it should not fit, but it should not push the next FormItem out of the group either"
              >
                <Input id="tooLongTop" />
              </FormItem>
              <FormItem htmlFor="theSameLongTop" top="And mine is not shorter than yours">
                <Input id="theSameLongTop" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="">
              <FormItem htmlFor="tooLong" top="A very long label on top, bursting at the seams">
                <Input id="tooLong" />
              </FormItem>
              <FormItem
                htmlFor="theSameLongBottom"
                bottom="And my label is at the bottom"
                bottomId="bottom"
              >
                <Input id="theSameLongBottom" aria-labelledby="bottom" />
              </FormItem>
            </React.Fragment>,
          ],
        },
        {
          mode: ['horizontal', 'vertical'],
          segmented: [true],
          children: [
            <React.Fragment key="kids">
              <FormItem htmlFor="lastName">
                <Input id="lastName" defaultValue="Smith" />
              </FormItem>
              <FormItem htmlFor="firstName">
                <Input id="firstName" defaultValue="John" />
              </FormItem>
              <FormItem htmlFor="middleName">
                <Input id="middleName" defaultValue="Robert" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem htmlFor="secondLastName">
                <Input id="secondLastName" defaultValue="Smith" />
              </FormItem>
              <FormItem htmlFor="firstNameError" status="error">
                <Input id="firstNameError" defaultValue="John" />
              </FormItem>
              <FormItem htmlFor="secondMiddleName">
                <Input id="secondMiddleName" defaultValue="Robert" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <ChipsInput value={chips} />
              </FormItem>
              <FormItem>
                <ChipsInput value={chips} />
              </FormItem>
              <FormItem>
                <ChipsInput value={chips} />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <Select options={[]} placeholder="Day" />
              </FormItem>
              <FormItem>
                <Select options={[]} placeholder="Month" />
              </FormItem>
              <FormItem>
                <Select options={[]} placeholder="Year" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <NativeSelect placeholder="Day" />
              </FormItem>
              <FormItem>
                <NativeSelect placeholder="Month" />
              </FormItem>
              <FormItem>
                <NativeSelect placeholder="Year" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <CustomSelect options={[]} placeholder="Day" />
              </FormItem>
              <FormItem>
                <CustomSelect options={[]} placeholder="Month" />
              </FormItem>
              <FormItem>
                <CustomSelect options={[]} placeholder="Year" />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <ChipsSelect value={chips} />
              </FormItem>
              <FormItem>
                <ChipsSelect value={chips} />
              </FormItem>
              <FormItem>
                <ChipsSelect value={chips} />
              </FormItem>
            </React.Fragment>,
            <React.Fragment key="kids">
              <FormItem>
                <ChipsSelect value={[]} placeholder="Day" />
              </FormItem>
              <FormItem>
                <ChipsSelect value={[]} placeholder="Month" />
              </FormItem>
              <FormItem>
                <ChipsSelect value={[]} placeholder="Year" />
              </FormItem>
            </React.Fragment>,
            <AdaptivityProvider hasPointer={false} key="kids">
              <FormItem htmlFor="text">
                <Input id="text" defaultValue="Text" />
              </FormItem>
              <FormItem>
                <DateInput />
              </FormItem>
            </AdaptivityProvider>,
          ],
        },
        {
          mode: ['horizontal'],
          removable: ['indent'],
          children: [
            <React.Fragment key="">
              <FormItem htmlFor="tooLongTop" top="A very long label on top, bursting at the seams">
                <Input id="tooLongTop" />
              </FormItem>
              <FormItem htmlFor="theSameLongTop" top="And mine is not shorter than yours">
                <Input id="theSameLongTop" />
              </FormItem>
            </React.Fragment>,
          ],
        },
        {
          noPadding: [true],
          removable: [undefined, true],
          mode: ['horizontal'],
          children: [
            <React.Fragment key="">
              <FormItem htmlFor="inputOne">
                <Input id="inputOne" />
              </FormItem>
              <FormItem htmlFor="inputTwo">
                <Input id="inputTwo" />
              </FormItem>
            </React.Fragment>,
          ],
        },
      ]}
    >
      {(props: FormLayoutGroupProps) => <FormLayoutGroup {...props} />}
    </ComponentPlayground>
  );
};
