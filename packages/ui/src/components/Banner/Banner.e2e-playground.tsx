import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Button } from '../Button/Button';
import { ButtonGroup } from '../ButtonGroup/ButtonGroup';
import { Div } from '../Div/Div';
import { Image } from '../Image/Image';
import { Banner, type BannerProps } from './Banner';

export const BannerPlayground = (props: ComponentPlaygroundProps) => {
  return (
    <ComponentPlayground
      {...props}
      propSets={[
        {
          after: [undefined, 'dismiss', 'chevron'],
          size: ['s', 'm'],
          actions: [undefined],
        },
        {
          size: ['s', 'm'],
          before: [undefined],
          actions: [
            undefined,
            <ButtonGroup mode="vertical" gap="m" key="fragment">
              <Button mode="primary">Try now</Button>
              <Button mode="secondary">Remind me later</Button>
            </ButtonGroup>,
          ],
        },
        {
          mode: ['image'],
          imageTheme: ['dark'],
          title: ['My achievements'],
          subtitle: ['9 of 36 unlocked'],
          background: [<div key="img-bg" style={{ backgroundColor: '#222222' }} />],
          before: [undefined],
          after: [undefined],
          actions: [
            <Button key="btn" appearance="overlay">
              Learn more
            </Button>,
          ],
        },
        {
          mode: ['image'],
          after: ['dismiss', 'chevron'],
          imageTheme: ['light'],
          title: ['My achievements'],
          subtitle: ['9 of 36 unlocked'],
        },
        {
          mode: ['image'],
          after: ['dismiss', 'chevron'],
          imageTheme: ['dark'],
          title: ['My achievements'],
          subtitle: ['9 of 36 unlocked'],
          background: [<div key="img-bg" style={{ backgroundColor: '#222222' }} />],
        },
        {
          title: ['Header'],
          subtitle: ['Subheader'],
          extraSubtitle: ['Extra Subhead'],
          actions: [<Button key="btn">Button</Button>],
        },
        {
          mode: ['image'],
          after: ['dismiss'],
          imageTheme: ['auto'],
          title: ['My achievements'],
          subtitle: ['9 of 36 unlocked'],
          background: [<div key="img-bg" style={{ backgroundColor: '#222222' }} />],
        },
      ]}
    >
      {(props: BannerProps) => (
        <Div>
          <Banner
            before={<Image size={96} src="" />}
            title="Live at the arena"
            subtitle="Big concert"
            after="dismiss"
            actions={<Button>Learn more</Button>}
            {...props}
          />
        </Div>
      )}
    </ComponentPlayground>
  );
};
