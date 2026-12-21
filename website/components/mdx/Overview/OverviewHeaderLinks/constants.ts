import spacesPgk from '@spaces-ui/ui/package.json';

export const SPACES_UI_CONFIG = {
  SPACES_UI_SRC_URL: 'packages/ui/src',
  REPOSITORY: spacesPgk.repository.url.replace('.git', ''),
  VERSION: spacesPgk.version,
  // TODO [docs]: змінити в package.json пакета Spaces UI
  HOMEPAGE: 'https://spaces-ui.github.io/ui',
} as const;
