import { Icon16ChainOutline, Icon24ExternalLinkOutline } from '@spaces-ui/icons';
import {
  ComponentPlayground,
  type ComponentPlaygroundProps,
} from '@spaces-ui-e2e/playground-helpers';
import { Link, type LinkProps } from './Link';

export const LinkFocusVisiblePlayground = (props: ComponentPlaygroundProps) => (
  <ComponentPlayground {...props}>
    {(props: LinkProps) => (
      <div style={{ width: 300, padding: 10 }}>
        By clicking “Continue”, you accept the{' '}
        <Link href="#" after={<Icon24ExternalLinkOutline width={16} height={16} />} {...props}>
          user agreement
        </Link>
        ...
      </div>
    )}
  </ComponentPlayground>
);

export const LinkWithIcons = (props: ComponentPlaygroundProps) => (
  <ComponentPlayground {...props}>
    {() => (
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
    )}
  </ComponentPlayground>
);
