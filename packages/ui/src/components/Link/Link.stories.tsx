import { Icon16ChainOutline, Icon24ExternalLinkOutline } from '@spaces-ui/icons';
import type { Meta, StoryFn } from '@storybook/react';
import { CanvasFullLayout, DisableCartesianParam } from '../../storybook/constants';
import { createStoryParameters } from '../../testing/storybook/createStoryParameters';
import { Link, type LinkProps } from './Link';

const story: Meta<LinkProps> = {
  title: 'Typography/Link',
  component: Link,
  parameters: createStoryParameters('Link', CanvasFullLayout, DisableCartesianParam),
  tags: ['Typography'],
};

export default story;

type Story = StoryFn<LinkProps>;
export const Playground: Story = (props: LinkProps) => <Link {...props} />;

Playground.args = {
  href: 'https://spaces-ui.github.io/ui/overview/about',
  children: 'About Spaces UI',
  after: <Icon24ExternalLinkOutline width={16} height={16} />,
};

export const WithIcon: Story = () => {
  return (
    <>
      <Link
        href="https://google.com"
        target="_blank"
        after={<Icon24ExternalLinkOutline width={16} height={16} />}
      >
        https://google.com
      </Link>
      <br />
      <Link href="/" before={<Icon16ChainOutline />}>
        Home
      </Link>
      <br />
      <Link
        href="https://example.com/video"
        target="_blank"
        before={<Icon16ChainOutline />}
        after={<Icon24ExternalLinkOutline width={16} height={16} />}
      >
        Home in a new window
      </Link>
    </>
  );
};
