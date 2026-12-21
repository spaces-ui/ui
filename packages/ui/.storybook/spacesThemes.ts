import { create } from 'storybook/theming';
import darkLogo from './addons/storybook-theme/spaces-ui-logo-dark.svg';
import lightLogo from './addons/storybook-theme/spaces-ui-logo-light.svg';

const commonProps = {
  brandTitle: 'Spaces UI Storybook',
  brandUrl: 'https://spaces-ui.github.io/ui/',
  brandTarget: '_blank',
};

export const spacesDarkTheme = create({
  base: 'dark',
  brandImage: darkLogo,
  appPreviewBg: '#000',
  ...commonProps,
});

export const spacesLightTheme = create({
  base: 'light',
  brandImage: lightLogo,
  ...commonProps,
});
