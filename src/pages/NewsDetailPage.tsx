import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { PageLink } from '../components/PageLink';
import type { JournalMediaAsset } from '../data/newsJournal';
import { BrandLogoMark, BrandWordmark360 } from '../components/BrandMarks';
import { AutoFitLogo } from '../components/AutoFitLogo';
import { EnquirySection } from '../components/EnquirySection';
import { DarkSectionShell } from '../components/DesignSystem';
import { EASE_CINEMATIC, VIEWPORT_REVEAL } from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';
import type { CmsNewsArticle } from '../types/cms';
import { sanitizeSafeUrl, sanitizeSlug } from '../utils/cmsHelpers';

/**
 * Auto-sliding "More News" Carousel rendered below individual News articles (/news/:slug).
 * - Mobile (< 768px): displays 2 news cards simultaneously and auto-slides smoothly from those 2 cards.
 * - Desktop (>= 1024px): displays 3 cards cleanly with prev/next arrows, pagination dots, and pause on hover.
 */
const MoreNewsAutoSlider: React.FC<{ articles: CmsNewsArticle[] }> = ({ articles }) => {
  const prefersReduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    return window.innerWidth < 1024 ? 2 : 3;
  });
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      setVisibleCount(window.innerWidth < 1024 ? 2 : 3);
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, articles.length - visibleCount);

  useEffect(() => {
    setSlideIdx((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    if (prefersReduced || isPaused || maxIndex <= 0) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused, maxIndex]);

  if (articles.length === 0) return null;

  const stepPrev = () => {
    setSlideIdx((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const stepNext = () => {
    setSlideIdx((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = endX - touchStartX.current;
      if (Math.abs(delta) > 36) {
        if (delta < 0) stepNext();
        else stepPrev();
      }
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  const translatePercent = (slideIdx * 100) / visibleCount;

  return (
    <section
      id="more-news"
      aria-label="More News"
      className="bg-white text-[#161616] pt-4 pb-16 sm:pb-20 px-4 sm:px-[5.5%]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="max-w-[1040px] mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#e51b32]">
              360 Management Journal
            </p>
            <h2 className="font-display text-[22px] sm:text-[28px] font-extrabold text-[#161616] mt-0.5">
              More <span className="text-[#e51b32]">News</span>
            </h2>
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={stepPrev}
                aria-label="Previous news articles"
                className="w-9 h-9 rounded-full border border-[#e51b32]/65 text-[#161616] hover:bg-[#e51b32] hover:text-white hover:border-[#e51b32] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                aria-label="Next news articles"
                className="w-9 h-9 rounded-full border border-[#e51b32]/65 text-[#161616] hover:bg-[#e51b32] hover:text-white hover:border-[#e51b32] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Viewport: 2 Cards Simultaneous on Mobile, 3 on Desktop */}
        <div
          className="overflow-hidden py-1 -mx-1.5 sm:-mx-2.5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              transform: `translate3d(-${translatePercent}%, 0, 0)`,
            }}
          >
            {articles.map((item) => (
              <div key={item.id} className="shrink-0 w-1/2 lg:w-1/3 px-1.5 sm:px-2.5 flex">
                <PageLink
                  to={`/news/${item.slug}`}
                  className="group w-full rounded-[14px] sm:rounded-[16px] bg-white border border-neutral-200/90 p-2.5 sm:p-4 flex flex-col justify-between shadow-[0_8px_24px_-10px_rgba(0,0,0,0.12)] hover:border-neutral-300 hover:shadow-[0_14px_32px_-12px_rgba(0,0,0,0.18)] transition-all duration-300 text-left"
                >
                  <div>
                    <div className="rounded-[10px] sm:rounded-[12px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                      <img
                        src={item.coverImage.src}
                        alt={item.coverImage.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                          item.coverImage.focalPointClass || 'object-center'
                        }`}
                      />
                    </div>

                    <h3 className="mt-2.5 sm:mt-3.5 font-display text-[12.5px] sm:text-[15px] font-bold text-[#161616] leading-snug line-clamp-2 group-hover:text-[#e51b32] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#55555a]">
                      {item.publishedLabel}
                    </p>

                    <div className="mt-1.5 sm:mt-2">
                      <span className="inline-block px-2.5 sm:px-3.5 py-0.5 rounded-full bg-[#e51b32] text-white font-display text-[9px] sm:text-[10px] font-semibold">
                        {item.category}
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] sm:text-[12px] text-[#3a3a40] leading-relaxed line-clamp-2 sm:line-clamp-3 text-justify">
                      {item.shortIntro}
                    </p>
                  </div>

                  <div className="mt-3 pt-1 flex justify-end">
                    <span className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-semibold text-[#e51b32] group-hover:translate-x-0.5 transition-transform">
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </PageLink>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        {maxIndex > 0 && (
          <div className="mt-5 flex items-center justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show More News slide ${idx + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-6 bg-[#e51b32]' : 'w-2 bg-neutral-300 hover:bg-[#e51b32]/50'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export const NewsDetailPage: React.FC = () => {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const prefersReduced = useReducedMotion();
  const { cms, isLoaded } = useCms();
  const [lightboxMedia, setLightboxMedia] = useState<JournalMediaAsset | null>(null);

  useEffect(() => {
    setLightboxMedia(null);
  }, [articleSlug]);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxMedia]);

  const publishedArticles = useMemo(
    () => cms.news.filter((item) => item.isPublished !== false),
    [cms.news]
  );

  const normalizedParam = sanitizeSlug(articleSlug || '', '');
  const article = useMemo(
    () =>
      publishedArticles.find(
        (item) => item.slug === articleSlug || sanitizeSlug(item.slug, '') === normalizedParam
      ),
    [publishedArticles, articleSlug, normalizedParam]
  );

  const moreNewsArticles = useMemo(() => {
    if (!article) return publishedArticles;
    const others = publishedArticles.filter((item) => item.id !== article.id);
    return others.length >= 2 ? others : publishedArticles;
  }, [publishedArticles, article]);

  const bodyParagraphs = useMemo(() => {
    if (!article) return [];
    const paras = [...article.content];
    if (
      article.subtitle &&
      paras.length > 0 &&
      paras[0].trim().toLowerCase() !== article.subtitle.trim().toLowerCase()
    ) {
      return [article.subtitle, ...paras];
    }
    return paras;
  }, [article]);

  if (!article && isLoaded) {
    return <Navigate to="/news" replace />;
  }

  if (!article) {
    return (
      <DarkSectionShell variant="burgundy-left" className="pt-[140px] min-h-[60vh]">
        <div className="max-w-3xl space-y-4 animate-pulse">
          <div className="h-4 w-32 rounded bg-white/15" />
          <div className="h-10 w-3/4 rounded bg-white/15" />
          <div className="h-5 w-2/3 rounded bg-white/10" />
        </div>
      </DarkSectionShell>
    );
  }

  const linkedBrand = cms.brands.find((b) => b.id === article.brandId);

  return (
    <>
      <PageMeta
        title={`${article.title} | ${cms.settings.company.name} Journal`}
        description={article.shortIntro}
        canonicalPath={`/news/${article.slug}`}
        ogType="article"
        ogImage={article.coverImage.src}
        seo={article.seo}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.shortIntro,
          datePublished: article.publishedAt,
          publisher: {
            '@type': 'Organization',
            name: cms.settings.company.legalName,
          },
        }}
      />

      {/* TOP SECTION: CRIMSON RADIAL TOP TRANSITIONING INTO WHITE + STRUCTURED ARTICLE VIEW */}
      <section className="relative overflow-hidden bg-white pt-[96px] sm:pt-[118px] pb-10 sm:pb-14 px-4 sm:px-[5.5%]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px] sm:h-[420px]"
          style={{
            background:
              'radial-gradient(ellipse at 68% 35%, #cf152c 0%, #860a19 36%, #2c0409 70%, #080808 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[360px] sm:h-[420px] opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-[1000px] mx-auto">
          <PageLink
            to="/news"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/85 hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All News</span>
          </PageLink>

          <motion.article
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: EASE_CINEMATIC }}
            className="rounded-[20px] bg-[#f4f4f6] text-[#161616] border border-neutral-200/90 p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)]"
          >
            {/* 2-Column Editorial Header matching 360 News Design V1 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
              <div className="md:col-span-6">
                <div className="rounded-[14px] overflow-hidden bg-neutral-200 aspect-[16/10] shadow-sm">
                  <img
                    src={article.coverImage.src}
                    alt={article.coverImage.alt}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      article.coverImage.focalPointClass || 'object-center'
                    }`}
                  />
                </div>
              </div>

              <div className="md:col-span-6 space-y-3 text-left">
                <h1 className="font-display text-[22px] sm:text-[26px] lg:text-[28px] font-bold text-[#161616] leading-[1.22]">
                  {article.title}
                </h1>

                <p className="text-[12.5px] sm:text-[13.5px] font-medium text-[#44444a]">
                  {article.publishedLabel}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <span className="inline-block px-4 py-1 rounded-full bg-[#e51b32] text-white font-display text-[11px] font-semibold tracking-wide">
                    {article.category}
                  </span>

                  {sanitizeSafeUrl(article.logoUrl) ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white border border-neutral-200 shadow-xs">
                      <AutoFitLogo
                        src={sanitizeSafeUrl(article.logoUrl)}
                        alt={article.divisionName || article.title}
                        className="h-5 max-w-[110px]"
                      />
                    </span>
                  ) : article.brandId === '360' || article.brandId === '360-management' ? (
                    <BrandWordmark360 tone="dark" size="xs" />
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-neutral-200 text-neutral-700 font-display text-[11px] font-semibold">
                      <BrandLogoMark
                        brandId={article.brandId}
                        customLightUrl={linkedBrand?.logoLightUrl}
                        customDarkUrl={linkedBrand?.logoDarkUrl}
                        altName={article.divisionName}
                        tone="dark"
                        className="w-4 h-4"
                      />
                      <span>{article.divisionName}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Full-Width Article Content with Clean Justified Margins */}
            <div className="mt-7 sm:mt-8 space-y-4 text-[13.5px] sm:text-[15px] leading-[1.74] text-[#1f1f24] text-justify">
              {bodyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 && article.subtitle ? 'font-semibold text-[#161616]' : ''}
                >
                  {paragraph}
                </p>
              ))}

              {article.keyHighlights && article.keyHighlights.length > 0 && (
                <div className="pt-2 space-y-2 text-left">
                  <p className="font-semibold text-[#161616]">
                    {article.highlightsHeading || 'Key Highlights:'}
                  </p>
                  <ul className="list-disc pl-6 space-y-1.5 text-[#1f1f24] text-justify">
                    {article.keyHighlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}

              {article.closingNote && <p>{article.closingNote}</p>}
            </div>

            {/* Optional Visual Gallery if article has multiple images */}
            {article.gallery.length > 1 && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REVEAL}
                transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
                className="mt-8 pt-6 border-t border-neutral-200 space-y-4"
              >
                <h2 className="font-display text-base sm:text-lg font-bold text-[#161616]">
                  Event &amp; Project Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {article.gallery.map((media, idx) => (
                    <button
                      key={`${media.src}-${idx}`}
                      type="button"
                      onClick={() => setLightboxMedia(media)}
                      className="group relative text-left rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-xs hover:border-[#e51b32]/60 transition-all cursor-pointer"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={media.src}
                          alt={media.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                            media.focalPointClass || 'object-center'
                          }`}
                        />
                      </div>
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      {media.caption && (
                        <div className="px-4 py-2.5 text-xs text-neutral-600 font-medium">
                          {media.caption}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.article>
        </div>
      </section>

      {/* AUTO-SCROLLING MORE NEWS SECTION DIRECTLY UNDER INDIVIDUAL ARTICLE */}
      <MoreNewsAutoSlider articles={moreNewsArticles} />

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxMedia && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxMedia.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxMedia(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.26, ease: EASE_CINEMATIC }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#111111] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#e51b32] text-white flex items-center justify-center hover:bg-[#c81529] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxMedia.src}
                alt={lightboxMedia.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              {lightboxMedia.caption && (
                <div className="px-6 py-4 text-xs sm:text-sm text-neutral-300 border-t border-white/10">
                  {lightboxMedia.caption}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT ENQUIRY */}
      <EnquirySection />
    </>
  );
};
