import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { EnquirySection } from '../components/EnquirySection';
import { AutoFitLogo } from '../components/AutoFitLogo';
import { EASE_CINEMATIC, EASE_HOVER, VIEWPORT_REVEAL } from '../components/MotionPrimitives';

interface BrandPortfolioCard {
  id: string;
  name: string;
  categoryTitle: string;
  description: string;
  bullets: string[];
  exploreLabel: string;
  href: string;
  featuredDark?: boolean;
}

const BRAND_PORTFOLIO_CARDS: BrandPortfolioCard[] = [
  {
    id: 'rewave-studio',
    name: 'Rewave Studio',
    categoryTitle: 'MARKETING SOLUTIONS',
    description:
      'Delivering creative marketing strategies, digital solutions, branding, and promotional services to build strong brand identities and drive business growth.',
    bullets: [
      'Social Media Marketing & Management.',
      'Website Design & Development.',
      'Corporate Photography & Videography.',
      'Corporate Podcast Production.',
      'Graphic Design & Creative Solutions.',
      'Printing & Product Services.',
    ],
    exploreLabel: 'Explore Rewave Studio',
    href: 'https://rewave.360management.lk',
    featuredDark: true,
  },
  {
    id: 'nexcen',
    name: 'NEXCEN',
    categoryTitle: 'DIGITAL & ADMIN SOLUTIONS',
    description:
      'Providing digital, ERP, web development, and administrative solutions to streamline business operations and improve organizational efficiency.',
    bullets: [
      'Website Development.',
      'Business Management Systems.',
      'Business Process Automation.',
      'Web & Mobile Applications.',
      'AI & Intelligent Solutions.',
      'Cloud & Digital Transformation.',
    ],
    exploreLabel: 'Explore Nexcen',
    href: 'https://nexcen.360management.lk',
  },
  {
    id: 'bizfin-corporate',
    name: 'BizFin Corporate',
    categoryTitle: 'ACCOUNTING & FINANCE SOLUTIONS',
    description:
      'Offering professional accounting, financial management, and business registration services to support financial stability and business success.',
    bullets: [
      'Management Accounting.',
      'Accounting Assignments.',
      'Tax – Personal & Corporate.',
      'Company Registrations – BR.',
      'Accounting Management Systems.',
      'EPF & ETF Services.',
      'Internal & External Audits.',
    ],
    exploreLabel: 'Explore BizFin Corporate',
    href: 'https://bizfin.360management.lk',
  },
  {
    id: 'hire-now-lanka',
    name: 'Hire Now Lanka',
    categoryTitle: 'HUMAN RESOURCE SOLUTIONS',
    description:
      'Providing comprehensive HR solutions, including recruitment and workforce management, to help businesses build and manage effective teams.',
    bullets: [
      'Man Power Services.',
      'Recruitment Services.',
      'Training Programs.',
      'Motivational Programs.',
      'Human Resource Management Systems.',
      'ETF & EPF Services.',
    ],
    exploreLabel: 'Explore Hire Now Lanka',
    href: 'https://hirenow.360management.lk',
  },
];

function BrandCardLogoLockup({ brandId, darkSurface }: { brandId: string; darkSurface?: boolean }) {
  switch (brandId) {
    case 'rewave-studio':
      return (
        <div className="inline-flex items-center gap-3 select-none">
          <svg
            viewBox="0 0 64 56"
            className="w-10 h-9 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 11C12 5 20 5 28 11C36 17 44 17 52 11L60 7V17L52 21C44 27 36 27 28 21C20 15 12 15 4 21V11Z"
              fill={darkSurface ? '#FFFFFF' : '#161616'}
            />
            <path
              d="M4 26C12 20 20 20 28 26C36 32 44 32 52 26L60 22V32L52 36C44 42 36 42 28 36C20 30 12 30 4 36V26Z"
              fill={darkSurface ? '#FFFFFF' : '#161616'}
            />
            <path
              d="M4 41C12 35 20 35 28 41C36 47 44 47 52 41L60 37V47L52 51C44 57 36 57 28 51C20 45 12 45 4 51V41Z"
              fill={darkSurface ? '#FFFFFF' : '#161616'}
            />
          </svg>
          <div className={`leading-none ${darkSurface ? 'text-white' : 'text-[#161616]'}`}>
            <div className="font-display text-[22px] font-bold tracking-tight">Rewave</div>
            <div className="font-display text-[9px] font-medium tracking-[0.42em] uppercase mt-1 opacity-85">
              STUDIO
            </div>
          </div>
        </div>
      );

    case 'nexcen':
      return (
        <div className="inline-flex items-center gap-3 select-none">
          <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
            <path d="M4 16C4 9.373 9.373 4 16 4H22V22H4V16Z" fill="#161616" />
            <rect x="26" y="4" width="18" height="18" rx="1.5" fill="#161616" />
            <rect x="4" y="26" width="18" height="18" rx="1.5" fill="#161616" />
            <path d="M26 26H44V32C44 38.627 38.627 44 32 44H26V26Z" fill="#161616" />
          </svg>
          <div className="leading-none text-[#161616]">
            <div className="font-display text-[20px] font-semibold tracking-[0.14em]">NEXCEN</div>
            <div className="font-display text-[7.5px] font-semibold tracking-[0.18em] uppercase text-neutral-600 mt-1">
              BUILD BEYOND LIMITS
            </div>
          </div>
        </div>
      );

    case 'bizfin-corporate':
      return (
        <div className="inline-flex items-center gap-3 select-none">
          <svg viewBox="0 0 64 40" className="w-12 h-8 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M4 6H19L24 18L30 8H39L44 18L50 6H60L48 34H39L34 22L28 34H18L4 6Z"
              fill="#111111"
            />
          </svg>
          <div className="leading-none text-[#161616]">
            <div className="font-display text-[21px] font-bold tracking-tight">BizFin</div>
            <div className="font-display text-[9px] font-medium tracking-[0.38em] text-neutral-600 mt-1">
              Corporate
            </div>
          </div>
        </div>
      );

    case 'hire-now-lanka':
      return (
        <div className="inline-flex items-center gap-2.5 select-none">
          <AutoFitLogo
            src="/assets/logo/Hire_Now_Lanka_-_Black_ce036c86.png"
            alt="Hire Now Lanka"
            className="w-11 h-11"
          />
          <div className="leading-none text-[#161616]">
            <div className="font-display text-[9px] font-semibold tracking-[0.42em] uppercase text-neutral-700">
              HIRE NOW
            </div>
            <div className="font-display text-[21px] font-black tracking-[0.06em] uppercase mt-0.5">
              LANKA
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

interface RippleWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

/**
 * Interactive Tablet Screen featuring:
 * - Centered Poppins + Lucida Calligraphy typography ("Bringing Every Business Function Together.")
 * - Smooth transition to the official 360 Management logo when hovered / tapped
 * - Interactive magnetic dot-mesh + glowing crimson ribbon & ripple wave canvas following cursor movement
 */
const InteractiveTabletShowcase: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const screenRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  const pointerRef = useRef<{
    x: number;
    y: number;
    smoothX: number;
    smoothY: number;
    active: boolean;
  }>({ x: 0, y: 0, smoothX: 0, smoothY: 0, active: false });

  const trailRef = useRef<TrailPoint[]>([]);
  const ripplesRef = useRef<RippleWave[]>([]);
  const lastRipplePosRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    const container = screenRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const p = pointerRef.current;
      p.smoothX += (p.x - p.smoothX) * 0.16;
      p.smoothY += (p.y - p.smoothY) * 0.16;

      // 1. Magnetic Dot Constellation that ripples & glows near cursor
      const spacing = width < 480 ? 22 : 28;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;
      const influenceRadius = width < 480 ? 95 : 135;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const baseY = offsetY + r * spacing;
          let drawX = baseX;
          let drawY = baseY;
          let dotRadius = 1.05;
          let dotAlpha = 0.09;
          let isHot = false;

          if (p.active) {
            const dx = baseX - p.smoothX;
            const dy = baseY - p.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius && dist > 0.001) {
              const force = 1 - dist / influenceRadius;
              const wave = Math.sin(force * Math.PI);
              drawX += (dx / dist) * wave * 8;
              drawY += (dy / dist) * wave * 8;
              dotRadius = 1.1 + force * 2.1;
              dotAlpha = 0.12 + force * 0.45;
              isHot = force > 0.22;
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = isHot
            ? `rgba(229, 27, 50, ${dotAlpha.toFixed(3)})`
            : `rgba(30, 30, 36, ${dotAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 2. Soft Luminous Crimson Aura around cursor
      if (p.active) {
        const aura = ctx.createRadialGradient(
          p.smoothX,
          p.smoothY,
          4,
          p.smoothX,
          p.smoothY,
          width < 480 ? 110 : 155
        );
        aura.addColorStop(0, 'rgba(229, 27, 50, 0.22)');
        aura.addColorStop(0.45, 'rgba(229, 27, 50, 0.09)');
        aura.addColorStop(1, 'rgba(229, 27, 50, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Silk Ribbon Trail following pointer movement
      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += 1;
        if (trail[i].age > 24) {
          trail.splice(i, 1);
        }
      }
      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const life = 1 - curr.age / 24;
          if (life <= 0) continue;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(229, 27, 50, ${(life * 0.34).toFixed(3)})`;
          ctx.lineWidth = Math.max(1, life * 4.5);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // 4. Concentric Expanding Ripple Rings
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.85;
        rp.alpha *= 0.94;
        if (rp.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229, 27, 50, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      if (p.active || trail.length > 0 || ripples.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    // Paint initial static subtle dots once
    render();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (!pointerRef.current.active) {
        pointerRef.current.smoothX = x;
        pointerRef.current.smoothY = y;
      }
      pointerRef.current.x = x;
      pointerRef.current.y = y;
      pointerRef.current.active = true;

      trailRef.current.push({ x, y, age: 0 });
      if (trailRef.current.length > 26) {
        trailRef.current.shift();
      }

      const distFromLastRipple = Math.hypot(
        x - lastRipplePosRef.current.x,
        y - lastRipplePosRef.current.y
      );
      if (distFromLastRipple > 34) {
        ripplesRef.current.push({ x, y, r: 8, alpha: 0.36 });
        if (ripplesRef.current.length > 10) ripplesRef.current.shift();
        lastRipplePosRef.current = { x, y };
      }

      ensureLoop();
    };

    const handlePointerEnter = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current = { x, y, smoothX: x, smoothY: y, active: true };
      ripplesRef.current.push({ x, y, r: 10, alpha: 0.42 });
      ensureLoop();
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      ensureLoop();
    };

    container.addEventListener('pointerenter', handlePointerEnter);
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      container.removeEventListener('pointerenter', handlePointerEnter);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [prefersReduced]);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
      className="relative w-full max-w-[820px] mx-auto select-none"
    >
      <div className="relative w-full aspect-[3/2]">
        {/* Interactive Screen Layer perfectly aligned inside TAB_Png bezel */}
        <div
          ref={screenRef}
          onMouseEnter={() => setIsActive(true)}
          onMouseLeave={() => setIsActive(false)}
          onClick={() => setIsActive((prev) => !prev)}
          role="region"
          aria-label="360 Management Interactive Brand Showcase"
          className="absolute left-[9.83%] right-[9.9%] top-[12.01%] bottom-[12.01%] rounded-[14px] sm:rounded-[22px] md:rounded-[26px] overflow-hidden bg-gradient-to-br from-[#f6f6f8] via-[#efefef] to-[#e6e6ea] flex items-center justify-center px-5 sm:px-10 cursor-pointer z-10"
        >
          {/* Interactive Cursor Wave / Magnetic Constellation Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          />

          {/* Centered Typography <-> 360 Management Logo Crossfade */}
          <AnimatePresence mode="wait">
            {!isActive ? (
              <motion.div
                key="headline"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.95, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -6 }}
                transition={{ duration: 0.32, ease: EASE_CINEMATIC }}
                className="relative z-10 text-center pointer-events-none"
              >
                <h1
                  className="text-[20px] sm:text-[32px] md:text-[40px] leading-[1.24] tracking-tight text-[#1e1e22] font-normal"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  <span className="block">Bringing Every Business</span>
                  <span className="block mt-0.5 sm:mt-1">
                    <span
                      className="text-[#e51b32] font-semibold pr-1.5 sm:pr-2 text-[22px] sm:text-[35px] md:text-[44px]"
                      style={{
                        fontFamily:
                          "'Lucida Calligraphy', 'Apple Chancery', 'Dancing Script', cursive",
                        fontStyle: 'italic',
                      }}
                    >
                      Function
                    </span>
                    <span className="font-normal">Together.</span>
                  </span>
                </h1>
              </motion.div>
            ) : (
              <motion.div
                key="logo360"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
                className="relative z-10 flex items-center justify-center pointer-events-none px-4"
              >
                <AutoFitLogo
                  src="/assets/logo/360_Logo_-_Black_Text__PNG__a57518a5.png"
                  alt="360 Management — Solutions Beyond Boundaries"
                  className="w-[210px] sm:w-[320px] md:w-[380px] h-[72px] sm:h-[110px]"
                  loading="eager"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tablet Metallic Bezel Overlay */}
        <img
          src="/assets/aistudio/TAB_Png_afcf1d23.png"
          alt="360 Management Tablet Showcase"
          fetchPriority="high"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-20 w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.28)]"
        />
      </div>
    </motion.div>
  );
};

export const BrandsPage: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <PageMeta
        title="Our Ecosystem of Brands | 360 Management"
        description="Explore the specialized brands within 360 Management: Rewave Studio, NEXCEN, BizFin Corporate, and Hire Now Lanka."
        canonicalPath="/brands"
      />

      {/* TOP HERO: CRIMSON RADIAL TOP TRANSITIONING TO WHITE WITH INTERACTIVE TABLET */}
      <section className="relative overflow-hidden bg-white pt-[96px] sm:pt-[116px] pb-6 sm:pb-10 px-3 sm:px-[5.5%]">
        {/* Crimson Radial Backdrop covering top 62% */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[62%] sm:h-[64%]"
          style={{
            background:
              'radial-gradient(ellipse at 68% 35%, #cf152c 0%, #860a19 36%, #2c0409 70%, #080808 100%)',
          }}
        />
        {/* Subtle architectural grid lines in crimson zone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[62%] sm:h-[64%] opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto">
          <InteractiveTabletShowcase />
        </div>
      </section>

      {/* PORTFOLIO HEADING & 2x2 SPECIALIZED BRANDS GRID */}
      <section className="bg-white text-[#161616] pt-4 sm:pt-6 pb-16 sm:pb-20 px-4 sm:px-[5.5%]">
        <div className="max-w-[1040px] mx-auto">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="text-center max-w-[740px] mx-auto"
          >
            <h2
              className="text-[22px] sm:text-[31px] md:text-[35px] font-medium leading-[1.28] tracking-tight text-[#161616]"
              style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              A diverse portfolio of solutions,
              <br className="hidden sm:inline" /> delivered through our{' '}
              <span className="font-bold text-[#e51b32]">integrated</span>
              <br className="hidden sm:inline" /> management expertise.
            </h2>
            <div className="mt-5 h-[1.5px] w-full max-w-[540px] mx-auto bg-[#e51b32]/80" />
          </motion.div>

          {/* 2x2 Brand Cards Grid */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {BRAND_PORTFOLIO_CARDS.map((brand, idx) => {
              const isDark = Boolean(brand.featuredDark);
              return (
                <motion.article
                  key={brand.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_REVEAL}
                  transition={{
                    duration: 0.52,
                    delay: (idx % 2) * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className={`group rounded-[16px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isDark
                      ? 'text-white border border-[#b5152a] shadow-[0_20px_48px_-14px_rgba(140,12,28,0.45)]'
                      : 'bg-[#f6f6f7] text-[#161616] border border-[#e51b32]/75 hover:border-[#e51b32] shadow-[0_10px_28px_-12px_rgba(0,0,0,0.08)] hover:shadow-[0_16px_36px_-12px_rgba(229,27,50,0.18)]'
                  }`}
                  style={
                    isDark
                      ? {
                          background:
                            'linear-gradient(155deg, #c41229 0%, #6d0816 44%, #120306 100%)',
                        }
                      : undefined
                  }
                >
                  <div>
                    {/* Brand Logo */}
                    <div className="min-h-[48px] flex items-center">
                      <BrandCardLogoLockup brandId={brand.id} darkSurface={isDark} />
                    </div>

                    {/* Category Heading */}
                    <h3
                      className={`mt-6 font-display text-[13px] sm:text-[14px] font-extrabold tracking-[0.06em] uppercase ${
                        isDark ? 'text-white' : 'text-[#e51b32]'
                      }`}
                    >
                      {brand.categoryTitle}
                    </h3>

                    {/* Summary Description */}
                    <p
                      className={`mt-2.5 text-[13px] leading-[1.6] ${
                        isDark ? 'text-white/90' : 'text-[#2e2e32]'
                      }`}
                    >
                      {brand.description}
                    </p>

                    {/* Service Bullet List */}
                    <ul
                      className={`mt-4 space-y-1.5 pl-4 text-[12.5px] sm:text-[13px] leading-[1.55] list-disc ${
                        isDark
                          ? 'text-white/90 marker:text-white/80'
                          : 'text-[#222226] marker:text-[#222226]'
                      }`}
                    >
                      {brand.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Explore External Brand Subdomain CTA */}
                  <div className="mt-7 pt-2 flex justify-end">
                    <motion.a
                      href={brand.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.2, ease: EASE_HOVER }}
                      className="w-full sm:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#e51b32] text-white font-display text-[12px] font-bold tracking-wide hover:bg-[#c91429] shadow-[0_8px_20px_-6px_rgba(229,27,50,0.55)] transition-colors"
                    >
                      <span>{brand.exploreLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM ENQUIRY SECTION */}
      <EnquirySection />
    </>
  );
};
