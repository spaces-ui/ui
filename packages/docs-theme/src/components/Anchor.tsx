'use client';

import * as React from 'react';
import { type LinkProps, Link as SpacesUILink } from '@spaces-ui/ui';
import NextLink from 'next/link';

type NextLinkProps = React.ComponentPropsWithoutRef<typeof NextLink>;

// With exactOptionalPropertyTypes, React.DOMAttributes<HTMLElement> and React.DOMAttributes<HTMLAnchorElement>
// become incompatible because they handle undefined differently.
// Use Omit to drop the conflicting props and redefine them with compatible types.
type AnchorProps = Omit<LinkProps, 'href' | 'as'> & {
  href?: NextLinkProps['href'] | undefined;
  as?: NextLinkProps['as'] | undefined;
};

const EXTERNAL_HREF_REGEX = /https?:\/\//;

const Link = React.forwardRef<HTMLElement, LinkProps>((props, ref) => (
  <SpacesUILink {...props} getRootRef={ref} />
));

if (process.env.NODE_ENV !== 'production') {
  Link.displayName = 'SpacesUILinkWithRef';
  Object.defineProperty(Link, 'name', {
    value: 'SpacesUILinkWithRef',
  });
}

export function Anchor({ href = '', as, children, ...props }: AnchorProps) {
  if (typeof href === 'string' && (typeof as === 'undefined' || typeof as === 'string')) {
    const newWindow = EXTERNAL_HREF_REGEX.test(href);
    if (newWindow) {
      return (
        <Link href={href} target="_blank" rel="noreferrer" as={as} {...props}>
          {children}&nbsp;↗
        </Link>
      );
    }

    if (href.startsWith('/') && !href.startsWith('//') && href.endsWith('.txt')) {
      const basePath = process.env.NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH || '';
      return (
        <Link href={`${basePath}${href}`} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <Link href={href} Component={NextLink} as={as} {...props}>
        {children}
      </Link>
    );
  }

  // Cast props to a type compatible with NextLink
  // Exclude href and as from restProps to avoid duplication
  const nextLinkProps = props as Omit<NextLinkProps, 'href' | 'as'>;
  return <NextLink href={href} {...(as !== undefined && { as })} {...nextLinkProps} />;
}
