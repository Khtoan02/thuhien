import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias['@'] = path.resolve(__dirname, 'src');
    return config;
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/social',
        destination: '/cong-dong',
        permanent: true,
      },
      {
        source: '/(.*)',
        has: [
          {
            type: 'host',
            value: 'thuhien.vercel.app',
          },
        ],
        destination: 'https://www.thuhien.online/$1',
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/danh-gia', destination: '/danh-gia-dinh-duong' },
      { source: '/checklist', destination: '/danh-gia-dinh-duong' },
      { source: '/thieu-sat', destination: '/danh-gia-thieu-sat' },
      { source: '/di-ung', destination: '/danh-gia-di-ung' },
      { source: '/tra-cuu-danh-gia', destination: '/tra-cuu' },
    ];
  },
};

export default nextConfig;
