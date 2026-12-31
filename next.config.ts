import type { NextConfig } from 'next';

const config: NextConfig = {
  // Emits a small self-contained server, which scripts/package.js turns into dist/.
  output: 'standalone',
  poweredByHeader: false,
};

export default config;
