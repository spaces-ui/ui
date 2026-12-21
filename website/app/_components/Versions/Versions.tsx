'use client';

import { Icon16LinkOutline } from '@spaces-ui/icons';
import { AdaptivityProvider, Button, VisuallyHidden } from '@spaces-ui/ui';
import { useFSRoute } from 'nextra/hooks';
import spacesPgk from '../../../../packages/ui/package.json';

const RELEASES_URL = 'https://github.com/spaces-ui/ui/releases';

export function Versions() {
  const route = useFSRoute();

  if (route === '/icons' || route.startsWith('/icons/')) {
    return null;
  }

  return (
    <AdaptivityProvider density="compact">
      <Button
        mode="secondary"
        appearance="neutral"
        size="l"
        href={RELEASES_URL}
        target="_blank"
        rel="noopener noreferrer"
        after={<Icon16LinkOutline />}
      >
        <VisuallyHidden>Версія</VisuallyHidden>v{spacesPgk.version}
      </Button>
    </AdaptivityProvider>
  );
}
