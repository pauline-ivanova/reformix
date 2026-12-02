/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400, // 1 day - reasonable cache time
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizeCss: true, // Optimize CSS output to reduce render-blocking
    optimizePackageImports: ['@heroicons/react', '@headlessui/react', 'react-icons'],
    optimizeServerReact: true,
    // Reduce legacy JavaScript by targeting modern browsers
    esmExternals: true,
  },
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  // Source maps go to Sentry via withSentryConfig — do not publish .map to the CDN
  // (public maps 404'd and failed Lighthouse valid-source-maps).
  productionBrowserSourceMaps: false,
  // Target modern browsers to reduce legacy JavaScript polyfills
  // This reduces bundle size by not including unnecessary polyfills
  webpack: (config, { dev, isServer, webpack }) => {
    // Belt-and-suspenders vs Next.js webpack leak of next-devtools (~840KB) into
    // production client chunks (vercel/next.js#89844). browserslistrc also fixed.
    if (!dev && !isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /[\\/]next[\\/]dist[\\/](next-devtools[\\/]userspace|client[\\/]dev[\\/]|client[\\/]app-link-gc)/,
          require.resolve('./lib/webpack-empty-stub.js'),
        ),
      );
      config.optimization = {
        ...config.optimization,
        minimize: true,
        minimizer: [
          ...(config.optimization.minimizer || []),
        ],
        // Split chunks more aggressively to reduce initial bundle size and improve code splitting
        splitChunks: {
          chunks: 'all',
          maxInitialRequests: 25,
          minSize: 20000,
          cacheGroups: {
            default: false,
            vendors: false,
            // Separate vendor chunks
            framework: {
              name: 'framework',
              chunks: 'all',
              test: /(?<!node_modules.*)[\\/]node_modules[\\/](react|react-dom|scheduler|prop-types|use-subscription)[\\/]/,
              priority: 40,
              enforce: true,
            },
            // Separate webpack runtime to reduce main bundle
            webpack: {
              name: 'webpack-runtime',
              test: /[\\/]node_modules[\\/](webpack|@next)[\\/]/,
              priority: 35,
              enforce: true,
            },
            lib: {
              test(module) {
                return module.size() > 160000 && /node_modules[/\\]/.test(module.identifier());
              },
              name(module) {
                const hash = require('crypto').createHash('sha1');
                hash.update(module.identifier());
                return hash.digest('hex').substring(0, 8);
              },
              priority: 30,
              minChunks: 1,
              reuseExistingChunk: true,
            },
            commons: {
              name: 'commons',
              minChunks: 2,
              priority: 20,
            },
            shared: {
              name(module, chunks) {
                return require('crypto')
                  .createHash('sha1')
                  .update(chunks.reduce((acc, chunk) => acc + chunk.name, ''))
                  .digest('hex')
                  .substring(0, 8);
              },
              priority: 10,
              minChunks: 2,
              reuseExistingChunk: true,
            },
          },
        },
      };
    }
    return config;
  },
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
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=()',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com https://challenges.cloudflare.com https://static.cloudflareinsights.com https://www.clarity.ms https://scripts.clarity.ms https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.google.com https://challenges.cloudflare.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://www.facebook.com https://connect.facebook.net https://*.ingest.sentry.io https://*.ingest.de.sentry.io; frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.facebook.com;",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Apex → www (permanent). Disable Vercel "Redirect to www" on the apex
      // domain so this runs instead of the platform 307 Temporary Redirect.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'reformix.barcelona' }],
        destination: 'https://www.reformix.barcelona/:path*',
        permanent: true,
      },
      // Legacy slug variants -> current slugs
      {
        source: '/reformas-de-cocinas',
        destination: '/reformas-cocinas',
        permanent: true,
      },
      {
        source: '/reformas-de-cocinas/',
        destination: '/reformas-cocinas',
        permanent: true,
      },
      {
        source: '/reformas-de-banos',
        destination: '/reformas-banos',
        permanent: true,
      },
      {
        source: '/reformas-de-banos/',
        destination: '/reformas-banos',
        permanent: true,
      },
      {
        source: '/reformas-de-salones',
        destination: '/reformas-salones',
        permanent: true,
      },
      {
        source: '/reformas-de-salones/',
        destination: '/reformas-salones',
        permanent: true,
      },
      {
        source: '/reformas-salon',
        destination: '/reformas-salones',
        permanent: true,
      },
      {
        source: '/reformas-terrazas',
        destination: '/reformas-terrazas-balcones',
        permanent: true,
      },
      {
        source: '/reformas-de-terrazas',
        destination: '/reformas-terrazas-balcones',
        permanent: true,
      },
      {
        source: '/reformas-de-terrazas/',
        destination: '/reformas-terrazas-balcones',
        permanent: true,
      },
      {
        source: '/reformas-de-habitaciones',
        destination: '/reformas-habitaciones',
        permanent: true,
      },
      {
        source: '/reformas-de-habitaciones/',
        destination: '/reformas-habitaciones',
        permanent: true,
      },
      {
        source: '/reformas-dormitorios',
        destination: '/reformas-habitaciones',
        permanent: true,
      },
      {
        source: '/reformas-de-recibidores',
        destination: '/reformas-recibidores',
        permanent: true,
      },
      {
        source: '/reformas-de-recibidores/',
        destination: '/reformas-recibidores',
        permanent: true,
      },
      {
        source: '/reformas-integrales-de-pisos',
        destination: '/reformas-integrales-pisos',
        permanent: true,
      },
      {
        source: '/reformas-integrales-de-pisos/',
        destination: '/reformas-integrales-pisos',
        permanent: true,
      },
      {
        source: '/rehabilitacion-integral-de-casas',
        destination: '/rehabilitacion-casas',
        permanent: true,
      },
      {
        source: '/rehabilitacion-integral-de-casas/',
        destination: '/rehabilitacion-casas',
        permanent: true,
      },
      {
        source: '/servicios-tecnicos-de-reforma',
        destination: '/servicios-tecnicos',
        permanent: true,
      },
      {
        source: '/servicios-tecnicos-de-reforma/',
        destination: '/servicios-tecnicos',
        permanent: true,
      },
      {
        source: '/aislamiento-termico-y-acustico',
        destination: '/aislamiento-termico-acustico',
        permanent: true,
      },
      {
        source: '/proyectos-de-interiorismo',
        destination: '/interiorismo-colaboracion',
        permanent: true,
      },
      {
        source: '/proyectos-de-interiorismo/',
        destination: '/interiorismo-colaboracion',
        permanent: true,
      },
      // Legacy image asset paths (rename / WebP migration)
      {
        source: '/images/hero-bg.webp',
        destination: '/images/reformas-barcelona-salon-hero.webp',
        permanent: true,
      },
      {
        source: '/images/hero-bg.jpg',
        destination: '/images/reformas-barcelona-salon-hero.webp',
        permanent: true,
      },
      {
        source: '/images/REFORMIX-2.png',
        destination: '/images/reformix-wordmark-horizontal.webp',
        permanent: true,
      },
      {
        source: '/images/reformix-logo-vertical-white.png',
        destination: '/images/reformix-logo-vertical-white.webp',
        permanent: true,
      },
      {
        source: '/images/montaje-muebles-cocinas.png',
        destination: '/images/montaje-muebles-cocinas.webp',
        permanent: true,
      },
      {
        source: '/images/alicatado-y-solados.png',
        destination: '/images/alicatado-y-solados.webp',
        permanent: true,
      },
      {
        source: '/images/ventanas-aluminio.png',
        destination: '/images/ventanas-aluminio.webp',
        permanent: true,
      },
      {
        source: '/images/og-alcance-montaje-muebles-cocinas.jpg',
        destination: '/images/og-alcance-montaje-muebles-cocinas.webp',
        permanent: true,
      },
      {
        source: '/images/1.webp',
        destination: '/images/proceso-paso-01.webp',
        permanent: true,
      },
      {
        source: '/images/2.webp',
        destination: '/images/proceso-paso-02.webp',
        permanent: true,
      },
      {
        source: '/images/3.webp',
        destination: '/images/proceso-paso-03.webp',
        permanent: true,
      },
      {
        source: '/images/4.webp',
        destination: '/images/proceso-paso-04.webp',
        permanent: true,
      },
      {
        source: '/images/5.webp',
        destination: '/images/proceso-paso-05.webp',
        permanent: true,
      },
      {
        source: '/images/6.webp',
        destination: '/images/proceso-paso-06.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-1.webp',
        destination: '/images/proceso-paso-01.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-2.webp',
        destination: '/images/proceso-paso-02.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-3.webp',
        destination: '/images/proceso-paso-03.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-4.webp',
        destination: '/images/proceso-paso-04.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-5.webp',
        destination: '/images/proceso-paso-05.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria-paso-6.webp',
        destination: '/images/proceso-paso-06.webp',
        permanent: true,
      },
      {
        source: '/images/pladur.webp',
        destination: '/images/pladur-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/fontaneria.webp',
        destination: '/images/fontaneria-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/calefaccion.webp',
        destination: '/images/calefaccion-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/albanileria.webp',
        destination: '/images/albanileria-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/impermeabilizaciones.webp',
        destination: '/images/impermeabilizaciones-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/retail.webp',
        destination: '/images/locales-comerciales-retail-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/bar.webp',
        destination: '/images/restaurantes-bares-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/clinica.webp',
        destination: '/images/clinicas-centros-sanitarios-en-barcelona.webp',
        permanent: true,
      },
      {
        source: '/images/hotel.webp',
        destination: '/images/hoteles-alojamientos-en-barcelona.webp',
        permanent: true,
      },
    ];
  },
  // Simplified webpack config - let Next.js handle optimizations by default
  // Over-complex webpack configs can actually slow down execution
};

const { withSentryConfig } = require('@sentry/nextjs/config');

// Trim: Vercel/dashboard pastes sometimes leave trailing \r\n and break sentry-cli.
const sentryOrg = process.env.SENTRY_ORG?.trim();
const sentryProject = process.env.SENTRY_PROJECT?.trim();
const sentryAuthToken = process.env.SENTRY_AUTH_TOKEN?.trim();

module.exports = withSentryConfig(nextConfig, {
  org: sentryOrg,
  project: sentryProject,
  authToken: sentryAuthToken,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
  webpack: {
    treeshake: {
      removeDebugLogging: true,
    },
  },
});

