import type * as React from 'react';
import { LogoIcon, LogoIconUwu, NextLink } from '@spaces-ui/docs-theme';
import { Icon16LinkOutline } from '@spaces-ui/icons';
import { Button } from '@spaces-ui/ui';
import { UwuModeSwitcher } from './UwuModeSwitcher.tsx';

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
      <LogoIcon width={44} height={23} viewBox="0 0 73 36" />
      <LogoIconUwu />•<FooterLink href="/icons/">Іконки</FooterLink>•
      <FooterLink href="https://spaces-ui.github.io/tokens/">Токени</FooterLink>•
      <UwuModeSwitcher />
    </>
  );
}
