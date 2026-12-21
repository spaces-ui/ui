import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@spaces-ui/ui'],

  modularizeImports: {
    '@spaces-ui/ui': {
      transform: '@spaces-ui/ui/dist/cssm',
      skipDefaultConversion: true,
    },
  },
  reactCompiler: true,
};

export default nextConfig;
