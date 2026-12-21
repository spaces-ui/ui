'use client';

import * as React from 'react';
import ReactDOM from 'react-dom';
import { Icon16ArticleBoxOutline } from '@spaces-ui/icons';
import { AdaptivityProvider, Button, VisuallyHidden } from '@spaces-ui/ui';
import dynamic from 'next/dynamic';
import { useFSRoute, useMounted } from 'nextra/hooks';
import spacesPgk from '../../../../packages/ui/package.json';

const VersionsModal = dynamic(() => import('./VersionsModal').then((mod) => mod.VersionsModal), {
  ssr: false,
});

function preloadVersionsModal() {
  void import('./VersionsModal').then((mod) => mod.preloadVersionsModal());
}

export function Versions() {
  const [open, setOpen] = React.useState(false);
  const [hasOpened, setHasOpened] = React.useState(false);
  const mounted = useMounted();
  const route = useFSRoute();

  if (route === '/icons' || route.startsWith('/icons/')) {
    return null;
  }

  return (
    <>
      <AdaptivityProvider density="compact">
        <Button
          mode="secondary"
          appearance="neutral"
          size="l"
          after={<Icon16ArticleBoxOutline />}
          onClick={() => {
            setHasOpened(true);
            setOpen((isOpen) => !isOpen);
          }}
          onMouseEnter={preloadVersionsModal}
        >
          <VisuallyHidden>Версія</VisuallyHidden>v{spacesPgk.version}
        </Button>
      </AdaptivityProvider>
      {mounted &&
        hasOpened &&
        ReactDOM.createPortal(<VersionsModal open={open} setOpen={setOpen} />, document.body)}
    </>
  );
}
