'use client';

import { NextLink, useConfig } from '@spaces-ui/docs-theme';
import { Button, Placeholder } from '@spaces-ui/ui';
import { Icon120IllustrationSpottyDetective } from './_components/Icon120IllustrationSpottyDetective';

export default function NotFound() {
  const { isBlog } = useConfig();
  const Component = isBlog ? 'div' : 'main';

  return (
    <Component
      id={isBlog ? undefined : 'spaces-docs-main'}
      tabIndex={isBlog ? undefined : -1}
      style={{ flex: '1 0' }}
    >
      <Placeholder
        icon={<Icon120IllustrationSpottyDetective />}
        title="Такої сторінки немає"
        action={
          <Button Component={NextLink} href="/" size="m">
            На головну
          </Button>
        }
        style={{
          flex: '1 0',
          height:
            'calc(100vh - var(--spaces_docs--navbar-height) - var(--spaces_docs--footer-height))',
        }}
      />
    </Component>
  );
}
