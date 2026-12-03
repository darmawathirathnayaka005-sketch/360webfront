import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { EnquirySection } from '../components/EnquirySection';
import { EASE_CINEMATIC, EASE_HOVER, VIEWPORT_REVEAL } from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';
import type { CmsNewsArticle } from '../types/cms';

/**
 * Editorial Pop-Up Modal matching "360 News (Pop-Up) Design - V1.pdf".
 * Displays a light neutral rounded surface, circular red top-right close button,
 * two-column image + headline/date/badge header, and structured body copy below.
 */
const NewsArticleModal: React.FC<{
  article: CmsNewsArticle | null;
  onClose: () => void;
}> = ({ article, onClose }) => {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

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

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: EASE_CINEMATIC }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#f3f3f4] text-[#161616] p-5 sm:p-8 lg:p-9 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.55)]"
          >
            {/* Top-Right Circular Red Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close news article"
              className="sticky top-0 float-right z-20 w-9 h-9 rounded-full bg-[#e51b32] text-white flex items-center justify-center hover:bg-[#c81529] active:scale-95 shadow-md transition-all cursor-pointer"
            >
              <X className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
            </button>

            {/* Two-Column Header: Left Photo + Right Headline / Date / Badge */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-center clear-none">
              <div className="md:col-span-6">
                <div className="rounded-[14px] overflow-hidden bg-neutral-200 aspect-[16/10] shadow-sm">
                  <img
                    src={article.coverImage.src}
                    alt={article.coverImage.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      article.coverImage.focalPointClass || 'object-center'
                    }`}
                  />
                </div>
              </div>

              <div className="md:col-span-6 md:pr-8 space-y-2.5">
                <h2
                  id="news-modal-title"
                  className="font-display text-[20px] sm:text-[24px] lg:text-[26px] font-bold text-[#161616] leading-[1.24]"
                >
                  {article.title}
                </h2>
                <p className="text-[12px] sm:text-[13px] font-medium text-[#44444a]">
                  {article.publishedLabel}
                </p>
                <div className="pt-0.5">
                  <span className="inline-block px-4 py-1 rounded-full bg-[#e51b32] text-white font-display text-[11px] font-semibold tracking-wide">
                    {article.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Full-Width Article Content */}
            <div className="mt-6 sm:mt-7 space-y-4 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#1f1f24]">
              {bodyParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 && article.subtitle ? 'font-semibold text-[#161616]' : ''}
                >
                  {paragraph}
                </p>
              ))}

              {article.keyHighlights && article.keyHighlights.length > 0 && (
                <div className="pt-1 space-y-2">
                  {article.highlightsHeading && (
                    <p className="font-medium text-[#161616]">{article.highlightsHeading}</p>
                  )}
                  <ul className="list-disc pl-6 space-y-1.5 text-[#1f1f24]">
                    {article.keyHighlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {article.closingNote && <p>{article.closingNote}</p>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Auto-sliding "More News" Section.
 * - Mobile view: displays 2 news cards simultaneously and auto-slides smoothly from 2 cards.
 * - Desktop view: displays 3 news cards with prev/next arrows, dots, and pause-on-hover.
 */
const MoreNewsSliderSection: React.FC<{
  articles: CmsNewsArticle[];
  onSelectArticle: (article: CmsNewsArticle) => void;
}> = ({ articles, onSelectArticle }) => {
  const prefersReduced = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    return window.innerWidth < 768 ? 2 : window.innerWidth < 1024 ? 2 : 3;
  });
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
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
    }, 3800);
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

  // Shift percentage per index: each slide occupies 100 / visibleCount % of the viewport.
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
        {/* Header Row */}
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

        {/* Auto-Sliding Viewport: 2 Cards Simultaneous on Mobile, 3 on Desktop */}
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
            {articles.map((article) => (
              <div
                key={article.id}
                className="shrink-0 w-1/2 lg:w-1/3 px-1.5 sm:px-2.5 flex"
              >
                <article
                  onClick={() => onSelectArticle(article)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(article);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className="group w-full rounded-[14px] sm:rounded-[16px] bg-white border border-[#e51b32]/75 p-2.5 sm:p-4 flex flex-col justify-between shadow-[0_8px_24px_-14px_rgba(0,0,0,0.12)] hover:border-[#e51b32] hover:shadow-[0_14px_32px_-12px_rgba(229,27,50,0.2)] transition-all duration-300 cursor-pointer text-left"
                >
                  <div>
                    <div className="rounded-[10px] sm:rounded-[12px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                      <img
                        src={article.coverImage.src}
                        alt={article.coverImage.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                          article.coverImage.focalPointClass || 'object-center'
                        }`}
                      />
                    </div>

                    <h3 className="mt-2.5 sm:mt-3.5 font-display text-[12.5px] sm:text-[15px] font-bold text-[#161616] leading-snug line-clamp-2 group-hover:text-[#e51b32] transition-colors">
                      {article.title}
                    </h3>

                    <p className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#55555a]">
                      {article.publishedLabel}
                    </p>

                    <div className="mt-1.5 sm:mt-2">
                      <span className="inline-block px-2.5 sm:px-3.5 py-0.5 rounded-full bg-[#e51b32] text-white font-display text-[9px] sm:text-[10px] font-semibold">
                        {article.category}
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] sm:text-[12px] text-[#3a3a40] leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {article.shortIntro}
                    </p>
                  </div>

                  <div className="mt-3 pt-1 flex justify-end">
                    <span className="inline-flex items-center gap-1 text-[11px] sm:text-[12px] font-semibold text-[#e51b32] group-hover:translate-x-0.5 transition-transform">
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </article>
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

export const NewsPage: React.FC = () => {
  const { cms } = useCms();
  const prefersReduced = useReducedMotion();
  const [selectedArticle, setSelectedArticle] = useState<CmsNewsArticle | null>(null);

  const publishedArticles = useMemo(
    () => cms.news.filter((a) => a.isPublished !== false),
    [cms.news]
  );

  const featuredArticle = publishedArticles[0] || null;
  const gridArticles = publishedArticles.slice(1, 5);
  const moreNewsArticles = useMemo(() => {
    const rest = publishedArticles.slice(5);
    return rest.length >= 2 ? rest : publishedArticles;
  }, [publishedArticles]);

  const scrollToMoreNews = () => {
    document.getElementById('more-news')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageMeta
        title="News & Insights | 360 Management"
        description="Official 360 Management Corporate News & Briefings across creative marketing, digital transformation, finance, and human resources."
        canonicalPath="/news"
      />

      {/* TOP SECTION: CRIMSON RADIAL TOP TRANSITIONING INTO WHITE WITH FEATURED STORY */}
      <section className="relative overflow-hidden bg-white pt-[96px] sm:pt-[118px] pb-6 sm:pb-10 px-4 sm:px-[5.5%]">
        {/* Deep Crimson Radial Backdrop over upper ~58% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[56%] sm:h-[60%]"
          style={{
            background:
              'radial-gradient(ellipse at 68% 35%, #cf152c 0%, #860a19 36%, #2c0409 70%, #080808 100%)',
          }}
        />
        {/* Subtle grid lines overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[56%] sm:h-[60%] opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Featured Editorial Lead Card */}
        {featuredArticle && (
          <div className="relative z-10 max-w-[1040px] mx-auto">
            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
              onClick={() => setSelectedArticle(featuredArticle)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedArticle(featuredArticle);
                }
              }}
              tabIndex={0}
              role="button"
              className="group rounded-[18px] bg-white border border-neutral-200/80 shadow-[0_20px_54px_-14px_rgba(0,0,0,0.28)] hover:border-[#e51b32]/60 p-4 sm:p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center cursor-pointer transition-all duration-300"
            >
              <div className="lg:col-span-6">
                <div className="rounded-[14px] overflow-hidden bg-neutral-100 aspect-[4/3] lg:aspect-[1.06/1]">
                  <img
                    src={featuredArticle.coverImage.src}
                    alt={featuredArticle.coverImage.alt}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                      featuredArticle.coverImage.focalPointClass || 'object-center'
                    }`}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center space-y-3 text-left">
                <h1 className="font-display text-[22px] sm:text-[26px] lg:text-[28px] font-bold text-[#161616] leading-[1.22] group-hover:text-[#e51b32] transition-colors">
                  {featuredArticle.title}
                </h1>

                <p className="text-[12px] sm:text-[13px] font-medium text-[#44444a]">
                  {featuredArticle.publishedLabel}
                </p>

                <div>
                  <span className="inline-block px-4 py-1 rounded-full bg-[#e51b32] text-white font-display text-[11px] font-semibold tracking-wide">
                    {featuredArticle.category}
                  </span>
                </div>

                {featuredArticle.subtitle && (
                  <p className="pt-2 text-[13.5px] sm:text-[14px] font-semibold text-[#161616] leading-snug">
                    {featuredArticle.subtitle}
                  </p>
                )}

                <div className="space-y-2.5 text-[12.5px] sm:text-[13.5px] text-[#35353a] leading-[1.65]">
                  {featuredArticle.content
                    .filter(
                      (para) =>
                        !featuredArticle.subtitle ||
                        para.trim().toLowerCase() !== featuredArticle.subtitle.trim().toLowerCase()
                    )
                    .slice(0, 3)
                    .map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                </div>

                <div className="pt-1 flex justify-end">
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#e51b32] group-hover:translate-x-1 transition-transform">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </section>

      {/* 2x2 EDITORIAL NEWS CARDS GRID */}
      <section className="bg-white text-[#161616] pt-4 sm:pt-6 pb-10 sm:pb-12 px-4 sm:px-[5.5%]">
        <div className="max-w-[1040px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {gridArticles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REVEAL}
                transition={{
                  duration: 0.5,
                  delay: (idx % 2) * 0.08,
                  ease: EASE_CINEMATIC,
                }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                onClick={() => setSelectedArticle(article)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedArticle(article);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group rounded-[16px] bg-white border border-[#e51b32]/75 p-4 sm:p-5 flex flex-col justify-between shadow-[0_10px_28px_-14px_rgba(0,0,0,0.08)] hover:border-[#e51b32] hover:shadow-[0_18px_38px_-14px_rgba(229,27,50,0.2)] transition-all duration-300 cursor-pointer text-left"
              >
                <div>
                  <div className="rounded-[12px] overflow-hidden bg-neutral-100 aspect-[16/10]">
                    <img
                      src={article.coverImage.src}
                      alt={article.coverImage.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        article.coverImage.focalPointClass || 'object-center'
                      }`}
                    />
                  </div>

                  <h2 className="mt-4 font-display text-[17px] sm:text-[19px] font-bold text-[#161616] leading-snug group-hover:text-[#e51b32] transition-colors">
                    {article.title}
                  </h2>

                  <p className="mt-1 text-[11.5px] font-medium text-[#44444a]">
                    {article.publishedLabel}
                  </p>

                  <div className="mt-2">
                    <span className="inline-block px-4 py-0.5 rounded-full bg-[#e51b32] text-white font-display text-[10.5px] font-semibold">
                      {article.category}
                    </span>
                  </div>

                  {article.subtitle && (
                    <p className="mt-3.5 text-[12.5px] sm:text-[13px] font-semibold text-[#161616] leading-snug">
                      {article.subtitle}
                    </p>
                  )}

                  <p className="mt-2 text-[12px] sm:text-[12.5px] text-[#3a3a40] leading-[1.6]">
                    {article.shortIntro}
                  </p>
                </div>

                <div className="mt-4 pt-2 flex justify-end">
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#e51b32] group-hover:translate-x-1 transition-transform">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Centered "Read all articles ->" CTA */}
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              onClick={scrollToMoreNews}
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_HOVER }}
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#e51b32] text-white font-display text-[13px] font-semibold shadow-[0_10px_24px_-6px_rgba(229,27,50,0.5)] hover:bg-[#c81529] transition-colors cursor-pointer"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* AUTO-SLIDING MORE NEWS SECTION */}
      <MoreNewsSliderSection
        articles={moreNewsArticles}
        onSelectArticle={(article) => setSelectedArticle(article)}
      />

      {/* ARTICLE POP-UP MODAL */}
      <NewsArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* BOTTOM ENQUIRY SECTION */}
      <EnquirySection />
    </>
  );
};
