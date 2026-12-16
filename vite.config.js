import { defineConfig, loadEnv } from 'vite';
import { getGoogleReviews } from './src/server/google-reviews.js';

function seoAndRobots(siteUrl, noindex) {
  const canIndex = Boolean(siteUrl) && !noindex;
  const robots = !siteUrl
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n${canIndex ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`;
  const sitemap = canIndex
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`
    : '';

  return {
    name: 'acai-imperio-seo-and-indexing',
    transformIndexHtml(html) {
      let output = html.replace('content="noindex,nofollow"', `content="${canIndex ? 'index,follow' : 'noindex,nofollow'}"`);
      if (siteUrl) output = output.replace('content="/assets/brand/acai-imperio-logo.png"', `content="${siteUrl}/assets/brand/acai-imperio-logo.png"`);
      if (canIndex) {
        output = output.replace('</head>', `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`);
      }
      return output;
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url || '/', 'http://vite.local').pathname;
        if (pathname === '/robots.txt') {
          response.setHeader('Content-Type', 'text/plain; charset=utf-8');
          response.end(robots);
          return;
        }
        if (pathname === '/sitemap.xml') {
          if (!sitemap) {
            response.statusCode = 404;
            response.end();
            return;
          }
          response.setHeader('Content-Type', 'application/xml; charset=utf-8');
          response.end(sitemap);
          return;
        }
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url || '/', 'http://vite.local').pathname;
        if (pathname !== '/sitemap.xml') {
          next();
          return;
        }
        if (!sitemap) {
          response.statusCode = 404;
          response.end();
          return;
        }
        response.setHeader('Content-Type', 'application/xml; charset=utf-8');
        response.end(sitemap);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (sitemap) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
    },
  };
}

function googleReviewsDev(reviewsEnv) {
  return {
    name: 'acai-imperio-google-reviews-dev-api',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url || '/', 'http://vite.local').pathname;
        if (pathname !== '/api/google-reviews') return next();
        if (request.method !== 'GET') {
          response.statusCode = 405;
          response.setHeader('Allow', 'GET');
          response.end(JSON.stringify({ code: 'method_not_allowed' }));
          return;
        }
        getGoogleReviews(reviewsEnv).then((result) => {
          response.statusCode = result.status;
          for (const [name, value] of Object.entries(result.headers)) response.setHeader(name, value);
          response.end(result.body);
        }).catch(() => {
          response.statusCode = 500;
          response.setHeader('Content-Type', 'application/json; charset=utf-8');
          response.end(JSON.stringify({ code: 'reviews_unavailable' }));
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Empty prefix is used only by the server middleware below; Vite still exposes
  // only VITE_* values to browser code through its default envPrefix.
  const env = loadEnv(mode, process.cwd(), '');
  const rawUrl = env.VITE_SITE_URL?.trim();
  let siteUrl = '';
  if (rawUrl) {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') throw new Error('VITE_SITE_URL must use HTTPS.');
    siteUrl = parsed.origin;
  }
  const noindex = !siteUrl || env.VITE_NOINDEX?.toLowerCase() === 'true';
  return {
    plugins: [seoAndRobots(siteUrl, noindex), googleReviewsDev(env)],
    // Three.js is a separately loaded scene chunk (about 135 KB gzipped).
    build: { chunkSizeWarningLimit: 600 },
  };
});
