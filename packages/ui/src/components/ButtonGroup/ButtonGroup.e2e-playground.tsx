import { Icon24Add, Icon24Attach } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { withLabel } from '@spaces-ui-e2e/utils';
import { Button } from '../Button/Button';
import { ButtonGroup, type ButtonGroupProps } from './ButtonGroup';

export const ButtonGroupPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          gap: ['none', 'space', 's', 'm'],
          style: [withLabel({ minWidth: 300 }, 'With min-width=300px')],
        },
        {
          stretched: [undefined, true],
          children: [undefined, withLabel('This veeeeeery long-long text', 'Long children')],
        },
      ]}
    >
      {({ mode, gap, stretched, style, children }: ButtonGroupProps) => (
        <ButtonGroup mode="vertical" gap={gap} stretched={stretched} style={style}>
          <Button size="l" appearance="accent" stretched>
            {children || 'Allow'}
          </Button>
          <Button size="l" appearance="accent" stretched>
            Finish
          </Button>
          <ButtonGroup mode="vertical" gap={gap} stretched>
            <ButtonGroup mode={mode} gap={gap} stretched>
              <Button size="l" appearance="negative" stretched>
                {children || 'Not now'}
              </Button>
              <Button size="l" appearance="positive" stretched>
                Continue
              </Button>
            </ButtonGroup>
            <ButtonGroup mode="horizontal" gap="space" stretched={stretched}>
              <Button
                size="l"
                appearance="accent"
                mode="tertiary"
                before={<Icon24Attach />}
                stretched
              >
                Attach a file
              </Button>
              <Button size="l" appearance="accent" before={<Icon24Add />} />
            </ButtonGroup>
          </ButtonGroup>
        </ButtonGroup>
      )}
    </ComponentPlayground>
  );
};

export const ButtonGroupWithAlignPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          mode: ['vertical', 'horizontal'],
          align: ['left', 'center', 'right'],
        },
      ]}
    >
      {({ mode, align }: ButtonGroupProps) => (
        <ButtonGroup mode={mode} align={align} style={{ width: '100%' }}>
          <Button size="l" appearance="accent">
            Allow
          </Button>
          <Button size="l" appearance="accent">
            Finish
          </Button>
          <ButtonGroup>
            <Button size="l" appearance="negative">
              Not now
            </Button>
            <Button size="l" appearance="positive">
              Continue
            </Button>
          </ButtonGroup>
        </ButtonGroup>
      )}
    </ComponentPlayground>
  );
};
