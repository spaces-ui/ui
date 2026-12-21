import { setStorybookThemeConfig, setSourceButtonConfig } from '@spaces-ui/storybook-addons';
import { GithubIcon } from '@storybook/icons';
import { spacesDarkTheme, spacesLightTheme } from './spacesThemes';

setStorybookThemeConfig({
  lightTheme: spacesLightTheme,
  darkTheme: spacesDarkTheme,
});

setSourceButtonConfig({
  baseUrl: 'https://github.com/spaces-ui/ui/tree/master/packages/ui',
  getUrl: (baseUrl, importPath) => {
    const pathWithoutFile = importPath.replace(/\/[^/]+\.stories\.tsx$/, '');
    const cleanPath = pathWithoutFile.replace(/^\.\//, '');
    return `${baseUrl}/${cleanPath}/`;
  },
  icon: GithubIcon,
  label: 'Open source on GitHub',
  title: 'Source',
});
