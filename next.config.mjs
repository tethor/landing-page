/**
 * Next.js 16 Configuration
 *
 * Optimized configuration for POCAPAY GO landing page with performance,
 * security, and SEO enhancements.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración de Turbopack
  turbopack: {
    // Habilitar Turbopack para desarrollo más rápido
    root: '/home/nezagg/landingpage',
  },

  // Note: cacheComponents is disabled for static export compatibility

  // Configuración de imágenes optimizada
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    // Remote patterns for external images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pocapay.com',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Compresión y optimización
  compress: true,

  // Configuración de headers de seguridad
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ];
  },

  // Optimización de webpack
  webpack: (config, { isServer, buildId, dev }) => {
    // Optimizaciones específicas para el cliente
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    // Optimizaciones para ambos entornos
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': '/src',
    };

    // Mejorar performance de builds
    if (!dev) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 20,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 10,
            reuseExistingChunk: true,
          },
        },
      };
    }

    return config;
  },

  // Configuración de envoltura
  env: {
    // Variables de entorno disponibles en el cliente
    NEXT_PUBLIC_APP_VERSION: process.env.npm_package_version || '2.1.0',
    NEXT_PUBLIC_BUILD_ID: process.env.VERCEL_GITHUB_COMMIT_SHA || 'dev',
  },

  // Configuración de typescript
  typescript: {
    // Ignorar errores de TypeScript en build
    ignoreBuildErrors: false,
  },

  // Configuración de rewrites, redirects, y headers
  async rewrites() {
    return [
      // Redirección para canonical URL
      {
        source: '/index.html',
        destination: '/',
      },
    ];
  },

  // Configuración de redirects
  async redirects() {
    return [
      // Redirección de URLs antiguas si existieran
      {
        source: '/old-page',
        destination: '/',
        permanent: true,
      },
    ];
  },

  // Configuración de exportación estática
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
