'use client';

import { LogoIcon, Navbar } from '@spaces-ui/docs-theme';

const additionalItems = [
  {
    title: 'Компоненти',
    href: '/overview/components-showcase',
    isActive: (activeRoute: string) =>
      ['/overview/', '/components/'].some((value) => activeRoute.includes(value)),
  },
];

export function DocsNavbar() {
  return (
    <Navbar
      logo={<LogoIcon />}
      logoHref="/overview/get-started"
      additionalItems={additionalItems}
    />
  );
}
