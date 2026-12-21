'use client';

import { Flex, Link, Title } from '@spaces-ui/ui';
import NextLink from 'next/link';
import Copyright from '@/client/common/Copyright';
import ProTip from '@/client/common/ProTip';

export function HomePageContent() {
  return (
    <Flex direction="column" justify="center" align="center" gap={16}>
      <Title level="3" Component="h1">
        Spaces UI — Next.js App Router example in TypeScript
      </Title>
      <Link Component={NextLink} href="/about">
        Go to the “About” page
      </Link>
      <ProTip />
      <Copyright />
    </Flex>
  );
}
