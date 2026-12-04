import express from 'express';
import crypto from 'crypto';
import { ensurePublicCmsLoaded, getPublicCmsPayload } from './store';
import {
  forwardPublicEnquiryToBackendApi,
  insertPublicEnquiryToSupabase,
} from './supabaseServer';
import { normalizeRoutePath } from '../src/utils/cmsHelpers';

function escapeXmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// In-memory rate limit bucket for public enquiry submissions (12 requests / minute per IP)
const enquiryRateBucket = new Map<string, { count: number; resetAt: number }>();

function checkEnquiryRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = enquiryRateBucket.get(ip);
  if (!entry || entry.resetAt < now) {
    enquiryRateBucket.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 12) return false;
  entry.count += 1;
  return true;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strictly public-only Express API for 360management.lk:
 * - Zero admin routes, zero user accounts, zero file uploads.
 * - Reads public CMS state via external standalone backend or read-only Supabase.
 */
export function createApiApp(): express.Express {
  const app = express();
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: '360-management-public-frontend' });
  });

  app.get('/api/cms/bootstrap', async (_req, res) => {
    await ensurePublicCmsLoaded();
    res.setHeader('Cache-Control', 'no-store');
    res.json(getPublicCmsPayload());
  });

  app.post('/api/enquiries', async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    if (!checkEnquiryRateLimit(ip)) {
      res.status(429).json({ error: 'Too many submissions. Please wait a minute and try again.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = String(body.fullName || '').trim().slice(0, 120);
    const companyName = String(body.companyName || '').trim().slice(0, 140);
    const corporateEmail = String(body.corporateEmail || '').trim().toLowerCase().slice(0, 160);
    const phoneNumber = String(body.phoneNumber || '').trim().slice(0, 30);
    const interestedService = String(body.interestedService || '').trim().slice(0, 120);
    const message = String(body.message || '').trim().slice(0, 2000);

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    if (companyName.length < 2) {
      res.status(400).json({ error: 'Please enter your company or organization name.' });
      return;
    }
    if (!EMAIL_REGEX.test(corporateEmail)) {
      res.status(400).json({ error: 'Please enter a valid corporate email address.' });
      return;
    }
    if (!interestedService) {
      res.status(400).json({ error: 'Please select a requirement option.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ error: 'Please describe your requirement (at least 10 characters).' });
      return;
    }

    const nowIso = new Date().toISOString();
    const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const referenceId = `ENQ-${Date.now().toString(36).toUpperCase()}-${randomSuffix}`;
    const id = crypto.randomUUID();

    const forwarded = await forwardPublicEnquiryToBackendApi({
      fullName,
      companyName,
      corporateEmail,
      phoneNumber,
      interestedService,
      message,
    });

    const insertedSupabase = await insertPublicEnquiryToSupabase({
      id,
      referenceId: forwarded?.referenceId || referenceId,
      fullName,
      companyName,
      corporateEmail,
      phoneNumber,
      interestedService,
      message,
      source: '360-management-web',
      submittedAtIso: forwarded?.submittedAtIso || nowIso,
    });

    res.status(201).json({
      success: true,
      id,
      referenceId: forwarded?.referenceId || referenceId,
      submittedAtIso: forwarded?.submittedAtIso || nowIso,
      storageMode: forwarded ? 'external-backend' : insertedSupabase ? 'supabase' : 'queued',
    });
  });

  app.get('/robots.txt', async (_req, res) => {
    await ensurePublicCmsLoaded();
    const cms = getPublicCmsPayload();
    const origin = (cms.settings.company.siteOrigin || 'https://360management.lk').replace(
      /\/+$/,
      ''
    );
    const extra = (cms.settings.seoIntegration?.robotsTxtExtra || '').trim();
    const lines = ['User-agent: *', 'Allow: /', `Sitemap: ${origin}/sitemap.xml`];
    if (extra) {
      lines.push('', extra);
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(lines.join('\n') + '\n');
  });

  app.get('/sitemap.xml', async (_req, res) => {
    await ensurePublicCmsLoaded();
    const cms = getPublicCmsPayload();
    const origin = (cms.settings.company.siteOrigin || 'https://360management.lk').replace(
      /\/+$/,
      ''
    );
    const todayDate = (cms.updatedAtIso || new Date().toISOString()).slice(0, 10);

    const resolveFullMedia = (url?: string): string | undefined => {
      if (!url) return undefined;
      if (/^https?:\/\//i.test(url)) return url;
      return `${origin}${url.startsWith('/') ? url : `/${url}`}`;
    };

    const urlEntries = new Map<
      string,
      { priority: string; changefreq: string; lastmod: string; image?: string; imageTitle?: string }
    >();

    const baseRoutes = [
      {
        path: '/',
        priority: '1.0',
        changefreq: 'weekly',
        image: resolveFullMedia(cms.settings.homeHero.heroImageUrl),
        imageTitle: cms.settings.company.name,
      },
      {
        path: '/news',
        priority: '0.9',
        changefreq: 'daily',
        image: resolveFullMedia(cms.settings.pageHeroes.news.bannerImageUrl),
        imageTitle: cms.settings.pageHeroes.news.title,
      },
      {
        path: '/brands',
        priority: '0.9',
        changefreq: 'weekly',
        image: resolveFullMedia(cms.settings.pageHeroes.brands.bannerImageUrl),
        imageTitle: cms.settings.pageHeroes.brands.title,
      },
      {
        path: '/about',
        priority: '0.8',
        changefreq: 'monthly',
        image: resolveFullMedia(cms.settings.pageHeroes.about.bannerImageUrl),
        imageTitle: cms.settings.pageHeroes.about.title,
      },
      {
        path: '/contact',
        priority: '0.8',
        changefreq: 'monthly',
        image: resolveFullMedia(cms.settings.pageHeroes.contact.bannerImageUrl),
        imageTitle: cms.settings.pageHeroes.contact.title,
      },
      {
        path: '/clients',
        priority: '0.7',
        changefreq: 'monthly',
        image: resolveFullMedia(cms.settings.pageHeroes.clients.bannerImageUrl),
        imageTitle: cms.settings.pageHeroes.clients.title,
      },
    ];

    for (const r of baseRoutes) {
      const seoMatch = cms.pageSeo.find((p) => normalizeRoutePath(p.routePath) === r.path);
      if (seoMatch?.robots?.toLowerCase().includes('noindex')) continue;
      urlEntries.set(r.path, {
        priority: r.priority,
        changefreq: r.changefreq,
        lastmod: todayDate,
        image: resolveFullMedia(seoMatch?.ogImageUrl) || r.image,
        imageTitle: seoMatch?.metaTitle || r.imageTitle,
      });
    }

    for (const brand of cms.brands) {
      if (brand.seo?.robots?.toLowerCase().includes('noindex')) continue;
      const pathStr = normalizeRoutePath(brand.seo?.canonicalPath || `/brands/${brand.slug}`);
      urlEntries.set(pathStr, {
        priority: '0.85',
        changefreq: 'monthly',
        lastmod: todayDate,
        image: resolveFullMedia(brand.seo?.ogImageUrl || brand.bannerImage?.src),
        imageTitle: brand.name,
      });
    }

    for (const article of cms.news) {
      if (article.seo?.robots?.toLowerCase().includes('noindex')) continue;
      const pathStr = normalizeRoutePath(article.seo?.canonicalPath || `/news/${article.slug}`);
      urlEntries.set(pathStr, {
        priority: '0.8',
        changefreq: 'monthly',
        lastmod: (article.publishedAt || todayDate).slice(0, 10),
        image: resolveFullMedia(article.seo?.ogImageUrl || article.coverImage?.src),
        imageTitle: article.title,
      });
    }

    const xmlRows = Array.from(urlEntries.entries())
      .map(([routePath, cfg]) => {
        const imageBlock = cfg.image
          ? `\n    <image:image>\n      <image:loc>${escapeXmlAttr(cfg.image)}</image:loc>${
              cfg.imageTitle ? `\n      <image:title>${escapeXmlAttr(cfg.imageTitle)}</image:title>` : ''
            }\n    </image:image>`
          : '';
        return `  <url>
    <loc>${escapeXmlAttr(`${origin}${routePath}`)}</loc>
    <lastmod>${escapeXmlAttr(cfg.lastmod)}</lastmod>
    <changefreq>${cfg.changefreq}</changefreq>
    <priority>${cfg.priority}</priority>${imageBlock}
  </url>`;
      })
      .join('\n');

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${xmlRows}
</urlset>`);
  });

  // Strict JSON 404 on any unknown /api/* route (including any /api/admin/* probes)
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  return app;
}
