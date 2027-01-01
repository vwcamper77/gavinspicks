import type {NextConfig} from 'next';
import {securityHeaders} from './lib/security-headers';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    const headers = securityHeaders();
    return [
      {source: '/', headers},
      {source: '/:path*', headers},
    ];
  },
};

export default nextConfig;
