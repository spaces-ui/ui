import type * as React from 'react';
import { LogoIcon, NextLink } from '@spaces-ui/docs-theme';
import { Icon16LinkOutline } from '@spaces-ui/icons';
import { Button } from '@spaces-ui/ui';
import { SupportBanner } from './SupportBanner/SupportBanner';

function FooterLink({ children, href }: React.PropsWithChildren<{ href: string }>) {
  const isExternal = /^https?:\/\//.test(href);
  const ownProps = isExternal
    ? {
        target: '_blank',
        rel: 'noopener noreferrer',
        after: <Icon16LinkOutline width={14} height={14} />,
      }
    : { Component: NextLink };
  return (
    <Button size="l" href={href} mode="link" appearance="neutral" {...ownProps}>
      {children}
    </Button>
  );
}

export function FooterLinks() {
  return (
    <>
      <LogoIcon />•<FooterLink href="https://spaces-ui.github.io/icons/">Іконки</FooterLink>•
      <FooterLink href="https://spaces-ui.github.io/tokens/">Токени</FooterLink>
      <SupportBanner />
    </>
  );
}
