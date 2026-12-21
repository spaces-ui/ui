// Pin process.env, since vite passes only NODE_ENV
declare const process: {
  readonly env: {
    readonly NODE_ENV: 'development' | 'production' | 'test';
  };
};
