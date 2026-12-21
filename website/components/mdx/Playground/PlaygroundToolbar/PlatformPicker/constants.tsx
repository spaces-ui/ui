import { Icon16Globe, Icon16LogoAndroid, Icon16LogoApple } from '@spaces-ui/icons';
import { Platform } from '@spaces-ui/ui';

export const PLATFORM_OPTIONS = [
  {
    'label': <Icon16LogoAndroid />,
    'value': Platform.ANDROID,
    'aria-label': 'Android',
  },
  {
    'label': <Icon16LogoApple />,
    'value': Platform.IOS,
    'aria-label': 'iOS',
  },
  {
    'label': <Icon16Globe />,
    'value': Platform.WEB,
    'aria-label': 'Web',
  },
];
