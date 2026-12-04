import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createApiApp } from './server/createApp';
import { ensurePublicCmsLoaded, getPublicCmsPayload } from './server/store';
import { getConfiguredCmsBackendOrigin } from './server/supabaseServer';
import {
  extractSiteVerificationToken,
  normalizeRoutePath,
  resolveSeoMeta,
} from './src/utils/cmsHelpers';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectDynamicSeoIntoHtml(baseHtml: string, reqPath: string): string {
  const cms = getPublicCmsPayload();
  const normalizedPath = normalizeRoutePath(reqPath);
  const siteOrigin = (cms.settings.company.siteOrigin || 'https://360management.lk').replace(
    /\/+$/,
    ''
  );

  let defaultTitle = `${cms.settings.company.name} | ${cms.settings.company.tagline}`;
  let defaultDesc =
    '360 Management (Pvt) Ltd. provides integrated business management solutions across technology, marketing, finance, administration, and human resources.';
  let defaultOgImage = '/assets/logo/360_Logo_-_Black_Text__PNG__a57518a5.png';
  let itemSeo = undefined;
  let ogType: 'website' | 'article' = 'website';

  if (normalizedPath.startsWith('/brands/')) {
    const slug = normalizedPath.slice('/brands/'.length);
    const brand = cms.brands.find((b) => b.slug === slug);
    if (brand) {
      defaultTitle = `${brand.name} — ${brand.shortCategory} | ${cms.settings.company.name}`;
      defaultDesc = brand.summary || brand.overview;
      defaultOgImage = brand.bannerImage.src;
      itemSeo = brand.seo;
    }
  } else if (normalizedPath.startsWith('/news/')) {
    const slug = normalizedPath.slice('/news/'.length);
    const article = cms.news.find((n) => n.slug === slug);
    if (article) {
      defaultTitle = `${article.title} | ${cms.settings.company.name} Journal`;
      defaultDesc = article.shortIntro;
      defaultOgImage = article.coverImage.src;
      itemSeo = article.seo;
      ogType = 'article';
    }
  }

  const resolved = resolveSeoMeta(
    normalizedPath,
    {
      title: defaultTitle,
      description: defaultDesc,
      ogImage: defaultOgImage,
      canonicalPath: normalizedPath,
    },
    cms.pageSeo,
    itemSeo
  );

  const canonicalUrl = `${siteOrigin}${resolved.canonicalPath}`;
  const fullOgImage = resolved.ogImage
    ? resolved.ogImage.startsWith('http')
      ? resolved.ogImage
      : `${siteOrigin}${resolved.ogImage}`
    : `${siteOrigin}/assets/logo/360_Logo_-_Black_Text__PNG__a57518a5.png`;

  const faviconHref =
    cms.settings.branding?.faviconUrl ||
    '/assets/logo/360_Logo_-_Black_Text__PNG__a57518a5_e4752958.png';

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(resolved.title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtmlAttr(resolved.description)}" />`
    )
    .replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtmlAttr(resolved.ogTitle)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtmlAttr(resolved.ogDescription)}" />`
    )
    .replace(
      /<meta\s+property="og:type"[\s\S]*?\/>/i,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/i,
      `<meta property="og:image" content="${escapeHtmlAttr(fullOgImage)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtmlAttr(resolved.ogTitle)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtmlAttr(resolved.ogDescription)}" />`
    )
    .replace(
      /<link\s+rel="icon"[\s\S]*?\/>/i,
      `<link rel="icon" type="image/png" href="${escapeHtmlAttr(faviconHref)}" />`
    );

  const extraHeadTags: string[] = [
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(fullOgImage)}" />`,
  ];

  const googleToken = extractSiteVerificationToken(
    cms.settings.seoIntegration?.googleSiteVerification
  );
  if (googleToken) {
    extraHeadTags.push(
      `<meta name="google-site-verification" content="${escapeHtmlAttr(googleToken)}" />`
    );
  }

  const bingToken = extractSiteVerificationToken(
    cms.settings.seoIntegration?.bingSiteVerification
  );
  if (bingToken) {
    extraHeadTags.push(
      `<meta name="msvalidate.01" content="${escapeHtmlAttr(bingToken)}" />`
    );
  }

  if (resolved.keywords) {
    extraHeadTags.push(
      `<meta name="keywords" content="${escapeHtmlAttr(resolved.keywords)}" />`
    );
  }
  if (resolved.robots && resolved.robots !== 'index, follow') {
    extraHeadTags.push(`<meta name="robots" content="${escapeHtmlAttr(resolved.robots)}" />`);
  }

  html = html.replace('</head>', `    ${extraHeadTags.join('\n    ')}\n  </head>`);
  return html;
}

async function startServer() {
  await ensurePublicCmsLoaded();

  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Safe proxy for uploaded media hosted on the separated CMS Backend origin (if configured)
  app.use('/uploads', async (req, res, next) => {
    const backendOrigin = getConfiguredCmsBackendOrigin();
    if (!backendOrigin || !/^\/[a-z0-9._/-]+$/i.test(req.path)) {
      next();
      return;
    }
    try {
      const upstream = await fetch(`${backendOrigin}/uploads${req.path}`);
      if (!upstream.ok) {
        res.status(upstream.status).end();
        return;
      }
      const contentType = upstream.headers.get('content-type');
      if (contentType) res.setHeader('Content-Type', contentType);
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.send(buf);
    } catch {
      res.status(502).end();
    }
  });

  // Mount strictly public API routes, /robots.txt, and /sitemap.xml
  app.use(createApiApp());

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      try {
        await ensurePublicCmsLoaded();
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(indexPath, 'utf8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        const html = injectDynamicSeoIntoHtml(template, req.path);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexPath = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false, maxAge: '7d' }));

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      const cleanRel = normalizeRoutePath(req.path).replace(/^\/+/, '');
      const routeHtmlPath = cleanRel ? path.resolve(distDir, cleanRel, 'index.html') : indexPath;
      const targetHtmlPath =
        cleanRel && routeHtmlPath.startsWith(distDir + path.sep) && fs.existsSync(routeHtmlPath)
          ? routeHtmlPath
          : indexPath;

      if (!fs.existsSync(targetHtmlPath)) {
        res.status(500).send('Production build not found. Run npm run build first.');
        return;
      }
      await ensurePublicCmsLoaded();
      const template = fs.readFileSync(targetHtmlPath, 'utf8');
      const html = injectDynamicSeoIntoHtml(template, req.path);
      res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`360 Management Public Website running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start 360 Management public server:', err);
  process.exit(1);
});
