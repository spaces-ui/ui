'use client';

import { Button, Flex, Title } from '@spaces-ui/ui';
import NextLink from 'next/link';
import Copyright from '@/client/common/Copyright';

export function AboutPageContent() {
  return (
    <Flex direction="column" justify="center" align="center" gap={16}>
      <Title level="3" Component="h1">
        Spaces UI - Next.js example in TypeScript
      </Title>
      <Button Component={NextLink} href="/">
        Go to the home page
      </Button>
      <Copyright />
    </Flex>
  );
}
