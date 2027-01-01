/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://static.cloudflareinsights.com https://cloudflareinsights.com https://plausible.shipsolo.io",
              "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://*.clarity.ms https://cloudflareinsights.com https://plausible.shipsolo.io",
              "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://*.clarity.ms https://plausible.shipsolo.io",
            ].join("; "),
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: "/background-remover",
        destination: "/tools/background-remover",
        permanent: true,
      },
    ]
  },
  webpack: (config, { isServer }) => {
    // Suppress warnings about Node.js APIs in Edge Runtime for Supabase
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      }
    }

    // Ignore specific warnings about process.versions and process.version
    config.ignoreWarnings = [
      {
        module: /node_modules\/@supabase\/realtime-js/,
        message: /.*process\.versions.*/,
      },
      {
        module: /node_modules\/@supabase\/supabase-js/,
        message: /.*process\.version.*/,
      },
    ]

    return config
  },
}

export default nextConfig
