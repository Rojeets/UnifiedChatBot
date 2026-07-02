import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['@ai-sdk/openai', '@ai-sdk/google'],
};

export default nextConfig;
