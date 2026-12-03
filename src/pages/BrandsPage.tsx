import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { EnquirySection } from '../components/EnquirySection';
import { AutoFitLogo } from '../components/AutoFitLogo';
import { BrandLogoMark } from '../components/BrandMarks';
import { EASE_CINEMATIC, EASE_HOVER, VIEWPORT_REVEAL } from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';
import { sanitizeSafeUrl } from '../utils/cmsHelpers';

interface BrandPortfolioCard {
  id: string;
  name: string;
  categoryTitle: string;
  description: string;
  bullets: string[];
  exploreLabel: string;
  href: string;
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

interface RippleWave {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

/**
 * Interactive Tablet Screen placed cleanly ON TOP of the tablet's inner display area (z-20 above z-10 bezel):
 * - Centered Poppins + Lucida Calligraphy typography ("Bringing Every Business Function Together.")
 * - Zero client logos inside the tablet
 * - Smooth crossfade to the official 360 Management logo when cursor enters / hovers (or taps on mobile)
 * - Exclusive kinetic cursor canvas inside the tablet screen:
 *   Multi-ribbon harmonic silk wave interference + magnetic geometric constellation + luminous crimson velocity trail & ripples
 */
const InteractiveTabletShowcase: React.FC<{ logo360Src: string }> = ({ logo360Src }) => {
  const prefersReduced = useReducedMotion();
  const screenRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  const pointerRef = useRef<{
    x: number;
    y: number;
    smoothX: number;
    smoothY: number;
    vx: number;
    vy: number;
    active: boolean;
    energy: number;
  }>({
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    vx: 0,
    vy: 0,
    active: false,
    energy: 0,
  });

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
    const startTime = performance.now();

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

    const render = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      const p = pointerRef.current;
      const prevSmoothX = p.smoothX;
      const prevSmoothY = p.smoothY;
      p.smoothX += (p.x - p.smoothX) * 0.16;
      p.smoothY += (p.y - p.smoothY) * 0.16;
      p.vx = p.smoothX - prevSmoothX;
      p.vy = p.smoothY - prevSmoothY;
      const speed = Math.hypot(p.vx, p.vy);
      p.energy += ((p.active ? 1 : 0) - p.energy) * 0.08;

      const influenceRadius = width < 480 ? 115 : 168;

      // 1. Soft Luminous Crimson Aurora Gradient around pointer
      if (p.energy > 0.02) {
        const aura = ctx.createRadialGradient(
          p.smoothX,
          p.smoothY,
          4,
          p.smoothX,
          p.smoothY,
          influenceRadius * 1.15
        );
        aura.addColorStop(0, `rgba(229, 27, 50, ${(0.2 * p.energy).toFixed(3)})`);
        aura.addColorStop(0.45, `rgba(229, 27, 50, ${(0.08 * p.energy).toFixed(3)})`);
        aura.addColorStop(1, 'rgba(229, 27, 50, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Flowing Multi-Ribbon Harmonic Silk Waves reacting smoothly to cursor coordinates
      const ribbonCount = 5;
      for (let r = 0; r < ribbonCount; r++) {
        const norm = r / (ribbonCount - 1);
        const baseY = height * (0.24 + norm * 0.52);
        const phase = t * (1.15 + r * 0.18) + r * 1.3;

        ctx.beginPath();
        const stepX = width < 480 ? 12 : 10;
        for (let x = 0; x <= width + stepX; x += stepX) {
          let y =
            baseY +
            Math.sin(x * 0.011 + phase) * (8 + r * 1.5) +
            Math.cos(x * 0.0055 - t * 0.8 + r) * 5;

          if (p.energy > 0.01) {
            const dx = x - p.smoothX;
            const dy = baseY - p.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius * 1.25) {
              const force = Math.pow(1 - dist / (influenceRadius * 1.25), 2) * p.energy;
              const pull = (p.smoothY - baseY) * 0.42;
              const ripple = Math.sin(dist * 0.07 - t * 6.5) * (14 + Math.min(speed, 18) * 0.55);
              y += (pull + ripple) * force;
            }
          }

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const ribbonGrad = ctx.createLinearGradient(0, baseY - 25, width, baseY + 25);
        const alphaBase = 0.045 + p.energy * 0.14;
        if (p.energy > 0.05) {
          const focus = Math.max(0.15, Math.min(0.85, p.smoothX / Math.max(1, width)));
          ribbonGrad.addColorStop(0, `rgba(25, 25, 32, ${(alphaBase * 0.5).toFixed(3)})`);
          ribbonGrad.addColorStop(
            Math.max(0, focus - 0.18),
            `rgba(229, 27, 50, ${(alphaBase * 0.85).toFixed(3)})`
          );
          ribbonGrad.addColorStop(focus, `rgba(229, 27, 50, ${(alphaBase * 1.9).toFixed(3)})`);
          ribbonGrad.addColorStop(
            Math.min(1, focus + 0.18),
            `rgba(229, 27, 50, ${(alphaBase * 0.85).toFixed(3)})`
          );
          ribbonGrad.addColorStop(1, `rgba(25, 25, 32, ${(alphaBase * 0.5).toFixed(3)})`);
          ctx.strokeStyle = ribbonGrad;
        } else {
          ctx.strokeStyle = `rgba(229, 27, 50, ${(alphaBase * 0.7).toFixed(3)})`;
        }
        ctx.lineWidth = r === 2 ? 1.55 : 1.05;
        ctx.stroke();
      }

      // 3. Magnetic Constellation Grid + Dynamic Proximity Mesh Links
      const spacing = width < 480 ? 26 : 32;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;
      const hotNodes: Array<{ x: number; y: number; force: number }> = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const baseY = offsetY + r * spacing;
          let drawX = baseX;
          let drawY = baseY;
          let dotRadius = 1.0;
          let dotAlpha = 0.085;
          let force = 0;

          if (p.energy > 0.01) {
            const dx = baseX - p.smoothX;
            const dy = baseY - p.smoothY;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius && dist > 0.001) {
              force = (1 - dist / influenceRadius) * p.energy;
              const swirl = Math.sin(force * Math.PI) * 10;
              drawX += (dx / dist) * swirl - (dy / dist) * force * 4.5;
              drawY += (dy / dist) * swirl + (dx / dist) * force * 4.5;
              dotRadius = 1.1 + force * 2.2;
              dotAlpha = 0.11 + force * 0.55;
              if (force > 0.34) {
                hotNodes.push({ x: drawX, y: drawY, force });
              }
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle =
            force > 0.2
              ? `rgba(229, 27, 50, ${dotAlpha.toFixed(3)})`
              : `rgba(32, 32, 38, ${dotAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // Dynamic triangular/constellation hairline threads between hot nodes around cursor
      const linkDist = spacing * 1.48;
      for (let i = 0; i < hotNodes.length; i++) {
        for (let j = i + 1; j < hotNodes.length; j++) {
          const a = hotNodes[i];
          const b = hotNodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const lineAlpha = Math.min(a.force, b.force) * (1 - d / linkDist) * 0.42;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(229, 27, 50, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // 4. Tapered Silk Ribbon Trail following pointer velocity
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
          ctx.strokeStyle = `rgba(229, 27, 50, ${(life * 0.42).toFixed(3)})`;
          ctx.lineWidth = Math.max(1, life * 4.5);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }

      // 5. Concentric Harmonic Ripple Pulses
      const ripples = ripplesRef.current;
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.speed;
        rp.alpha *= 0.94;
        if (rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229, 27, 50, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 6. Precision Magnetic Cursor Reticle inside tablet screen
      if (p.energy > 0.1) {
        ctx.beginPath();
        ctx.arc(p.smoothX, p.smoothY, 6 + Math.sin(t * 5) * 1.4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(229, 27, 50, ${(0.45 * p.energy).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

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
      if (trailRef.current.length > 28) {
        trailRef.current.shift();
      }

      const distFromLastRipple = Math.hypot(
        x - lastRipplePosRef.current.x,
        y - lastRipplePosRef.current.y
      );
      if (distFromLastRipple > 34) {
        ripplesRef.current.push({ x, y, r: 8, alpha: 0.4, speed: 2.0 });
        if (ripplesRef.current.length > 12) ripplesRef.current.shift();
        lastRipplePosRef.current = { x, y };
      }
    };

    const handlePointerEnter = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current.x = x;
      pointerRef.current.y = y;
      pointerRef.current.smoothX = x;
      pointerRef.current.smoothY = y;
      pointerRef.current.active = true;
      ripplesRef.current.push({ x, y, r: 10, alpha: 0.5, speed: 2.4 });
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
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
        {/* Tablet Metallic Bezel Base Layer (z-10) */}
        <img
          src="/assets/aistudio/TAB_Png_afcf1d23.png"
          alt="360 Management Tablet Showcase"
          fetchPriority="high"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 w-full h-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.28)]"
        />

        {/* Interactive Screen Layer cleanly positioned INSIDE bezel over the opaque screen area (z-20) */}
        <div
          ref={screenRef}
          onMouseEnter={() => setIsActive(true)}
          onMouseLeave={() => setIsActive(false)}
          onClick={() => setIsActive((prev) => !prev)}
          role="region"
          aria-label="360 Management Interactive Brand Showcase"
          className="absolute left-[9.92%] right-[9.96%] top-[12.12%] bottom-[12.12%] rounded-[14px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#f6f6f8] via-[#efefef] to-[#e7e7ec] flex items-center justify-center px-5 sm:px-10 cursor-pointer z-20"
        >
          {/* Interactive Cursor Silk Wave / Constellation Canvas (Exclusive to Tablet Screen) */}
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
                transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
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
                initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.32, ease: EASE_CINEMATIC }}
                className="relative z-10 flex items-center justify-center pointer-events-none px-4"
              >
                <AutoFitLogo
                  src={logo360Src}
                  alt="360 Management — Solutions Beyond Boundaries"
                  className="w-[210px] sm:w-[320px] md:w-[380px] h-[72px] sm:h-[110px]"
                  loading="eager"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export const BrandsPage: React.FC = () => {
  const { cms } = useCms();
  const prefersReduced = useReducedMotion();
  const [activeBrandId, setActiveBrandId] = useState<string>('rewave-studio');

  const logo360Src =
    sanitizeSafeUrl(cms.settings.branding.logoDarkUrl) ||
    '/assets/logo/360_Logo_-_Black_Text__PNG__a57518a5.png';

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
          <InteractiveTabletShowcase logo360Src={logo360Src} />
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

          {/* 2x2 Brand Cards Grid — Dynamically Linked to CMS/Backend Uploaded Brand Logos + Hover Crimson Swap */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {BRAND_PORTFOLIO_CARDS.map((brand, idx) => {
              const cmsBrand = cms.brands.find(
                (b) => b.id === brand.id || b.slug === brand.id
              );
              const isHighlighted = activeBrandId === brand.id;
              const tone = isHighlighted ? 'light' : 'dark';
              const customLightUrl = sanitizeSafeUrl(cmsBrand?.logoLightUrl);
              const customDarkUrl = sanitizeSafeUrl(cmsBrand?.logoDarkUrl);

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
                  onMouseEnter={() => setActiveBrandId(brand.id)}
                  onFocus={() => setActiveBrandId(brand.id)}
                  className={`group rounded-[16px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isHighlighted
                      ? 'text-white border border-[#b5152a] shadow-[0_20px_48px_-14px_rgba(140,12,28,0.45)]'
                      : 'bg-[#f6f6f7] text-[#161616] border border-[#e51b32]/75 hover:border-[#e51b32] shadow-[0_10px_28px_-12px_rgba(0,0,0,0.08)]'
                  }`}
                  style={
                    isHighlighted
                      ? {
                          background:
                            'linear-gradient(155deg, #c41229 0%, #6d0816 44%, #120306 100%)',
                        }
                      : undefined
                  }
                >
                  <div>
                    {/* Brand Logo linked from CMS / Backend brand configuration */}
                    <div className="min-h-[54px] flex items-center justify-start">
                      <BrandLogoMark
                        brandId={cmsBrand?.id || brand.id}
                        customLightUrl={customLightUrl}
                        customDarkUrl={customDarkUrl}
                        altName={cmsBrand?.name || brand.name}
                        tone={tone}
                        preferHorizontal
                        align="left"
                        className="w-[180px] sm:w-[210px] h-[50px]"
                      />
                    </div>

                    {/* Category Heading */}
                    <h3
                      className={`mt-6 font-display text-[13px] sm:text-[14px] font-extrabold tracking-[0.06em] uppercase transition-colors duration-300 ${
                        isHighlighted ? 'text-white' : 'text-[#e51b32]'
                      }`}
                    >
                      {brand.categoryTitle}
                    </h3>

                    {/* Summary Description (Clean justified edges) */}
                    <p
                      className={`mt-2.5 text-[13px] leading-[1.65] text-justify transition-colors duration-300 ${
                        isHighlighted ? 'text-white/90' : 'text-[#2e2e32]'
                      }`}
                    >
                      {brand.description}
                    </p>

                    {/* Service Bullet List */}
                    <ul
                      className={`mt-4 space-y-1.5 pl-4 text-[12.5px] sm:text-[13px] leading-[1.55] list-disc transition-colors duration-300 ${
                        isHighlighted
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
