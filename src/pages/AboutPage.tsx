import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PageMeta } from '../components/PageMeta';
import { EnquirySection } from '../components/EnquirySection';
import {
  AnimatedStatValue,
  EASE_CINEMATIC,
  EASE_HOVER,
  VIEWPORT_REVEAL,
} from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';

const ABOUT_STATS = [
  { id: 'brands', value: '5', label: 'SPECIALISED BRANDS' },
  { id: 'clients', value: '50+', label: 'HAPPY CLIENTS' },
  { id: 'years', value: '3+', label: 'YEARS EXPERIENCE' },
  { id: 'projects', value: '40+', label: 'PROJECTS DELIVERED' },
];

const InnovationAnimatedIcon: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
    {/* Connected 3-piece puzzle foundation */}
    <path
      d="M14 17H28V20.5C28 22 29.3 23 30.8 23C32.3 23 33.5 22 33.5 20.5V17H34V31H30.5C29 31 28 32.3 28 33.8C28 35.3 29 36.5 30.5 36.5H34V47H14V35.5H17.5C19 35.5 20 34.3 20 32.8C20 31.3 19 30 17.5 30H14V17Z"
      fill="white"
      fillOpacity="0.96"
    />
    <path
      d="M34 33H49V47H34V42.5C35.8 42.5 37 41.2 37 39.7C37 38.2 35.8 37 34 37V33Z"
      fill="white"
      fillOpacity="0.96"
    />
    {/* Detached top-right kinetic puzzle piece */}
    <motion.g
      animate={reduced ? undefined : { x: [0, 3.2, 0], y: [0, -3.2, 0], rotate: [8, 15, 8] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '44px', originY: '21px' }}
    >
      <path
        d="M37 11H49V23.5H45.2C43.7 23.5 42.5 24.7 42.5 26.2C42.5 27.7 43.7 29 45.2 29H49V30H37V23.2C38.5 23.2 39.8 22 39.8 20.5C39.8 19 38.5 17.8 37 17.8V11Z"
        fill="white"
      />
    </motion.g>
  </svg>
);

const IntegrityAnimatedIcon: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
    {/* Connecting trust web lines */}
    <motion.g
      animate={reduced ? undefined : { opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      stroke="white"
      strokeWidth="2.1"
      strokeLinecap="round"
    >
      <line x1="34" y1="15" x2="18" y2="25" />
      <line x1="34" y1="15" x2="48" y2="24" />
      <line x1="18" y1="25" x2="32" y2="33" />
      <line x1="48" y1="24" x2="32" y2="33" />
      <line x1="18" y1="25" x2="21" y2="45" />
      <line x1="21" y1="45" x2="46" y2="45" />
      <line x1="48" y1="24" x2="46" y2="45" />
      <line x1="32" y1="33" x2="46" y2="45" />
    </motion.g>
    {/* Outer user node circles */}
    {[
      { cx: 34, cy: 15, r: 5 },
      { cx: 18, cy: 25, r: 5 },
      { cx: 48, cy: 24, r: 4.5 },
      { cx: 21, cy: 45, r: 4.8 },
      { cx: 46, cy: 45, r: 4.5 },
    ].map((node, i) => (
      <g key={i}>
        <circle cx={node.cx} cy={node.cy} r={node.r} fill="#e51b32" stroke="white" strokeWidth="2.1" />
        <circle cx={node.cx} cy={node.cy - 1.2} r={node.r * 0.34} fill="white" />
        <path
          d={`M${node.cx - node.r * 0.56} ${node.cy + node.r * 0.62}C${node.cx - node.r * 0.3} ${node.cy + node.r * 0.18} ${node.cx + node.r * 0.3} ${node.cy + node.r * 0.18} ${node.cx + node.r * 0.56} ${node.cy + node.r * 0.62}`}
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    ))}
    {/* Central pulsing integrity user badge */}
    <motion.g
      animate={reduced ? undefined : { scale: [1, 1.09, 1] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '32px', originY: '33px' }}
    >
      <circle cx="32" cy="33" r="6.8" fill="#e51b32" stroke="white" strokeWidth="2.3" />
      <circle cx="32" cy="31.2" r="2.2" fill="white" />
      <path
        d="M27.8 36.8C29 34.8 35 34.8 36.2 36.8"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </motion.g>
  </svg>
);

const ExcellenceAnimatedIcon: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
    <motion.g
      animate={reduced ? undefined : { y: [0, -2.2, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Left & Right Trophy Handles */}
      <path
        d="M20 20H14C14 29 17.5 33 22 33.5"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M44 20H50C50 29 46.5 33 42 33.5"
        stroke="white"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Solid Classic Goblet Bowl */}
      <path
        d="M20 16H44V26C44 33.5 38.6 39 32 39C25.4 39 20 33.5 20 26V16Z"
        fill="white"
      />
      {/* Stem & Pedestal Base */}
      <rect x="29.5" y="38.5" width="5" height="7" rx="1" fill="white" />
      <path d="M23 45.5H41L43 50H21L23 45.5Z" fill="white" />
    </motion.g>
    {/* Subtle Excellence Star Sparkle */}
    <motion.path
      d="M49 12L50.2 14.8L53 16L50.2 17.2L49 20L47.8 17.2L45 16L47.8 14.8L49 12Z"
      fill="white"
      animate={reduced ? undefined : { opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '49px', originY: '16px' }}
    />
  </svg>
);

const CollaborationAnimatedIcon: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
    <motion.g
      animate={reduced ? undefined : { rotate: [-2, 2, -2], y: [0, -1.2, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '32px', originY: '32px' }}
    >
      {/* Left Sleeve */}
      <path d="M9 28L16 20L21 25L14 33L9 28Z" fill="white" />
      {/* Right Sleeve */}
      <path d="M55 28L48 20L43 25L50 33L55 28Z" fill="white" />
      {/* Interlocking Hands Body */}
      <path
        d="M21 25L27 21C29 19.8 31.4 20.1 33 21.6L36 24.5C37.4 25.8 36.4 28 34.4 28H31.2C30 28 29 28.8 28.6 29.8L27.5 32.5L40 43.2C41.4 44.4 43.5 44.2 44.6 42.8C45.6 41.5 45.4 39.6 44.2 38.5L36.2 31.8"
        fill="white"
      />
      <path
        d="M43 25L35.5 21.5L31.5 25.2C30.4 26.2 30.6 28 31.9 28.7L42 36.2L49 32L43 25Z"
        fill="white"
        fillOpacity="0.92"
      />
      {/* Clasped Finger Pill Knuckles at bottom center */}
      <rect
        x="21.5"
        y="32"
        width="5"
        height="9"
        rx="2.5"
        transform="rotate(42 24 36.5)"
        fill="white"
      />
      <rect
        x="25.5"
        y="35"
        width="5"
        height="9"
        rx="2.5"
        transform="rotate(42 28 39.5)"
        fill="white"
      />
      <rect
        x="29.5"
        y="38"
        width="5"
        height="8.5"
        rx="2.5"
        transform="rotate(42 32 42.2)"
        fill="white"
      />
    </motion.g>
  </svg>
);

const GrowthAnimatedIcon: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 64 64" className="w-11 h-11 sm:w-12 sm:h-12" fill="none" aria-hidden="true">
    {/* Crisp L-Frame Axis */}
    <path
      d="M16 16V46H48"
      stroke="white"
      strokeWidth="3.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* Upward Animated Zig-Zag Trend Arrow */}
    <motion.g
      animate={reduced ? undefined : { x: [0, 1.5, 0], y: [0, -1.5, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.path
        d="M21 38L28.5 30.5L34.5 35.5L45.5 23"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? false : { pathLength: 0.7 }}
        animate={reduced ? undefined : { pathLength: [0.7, 1, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
      />
      <path
        d="M39.5 22.8H46V29.3"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.g>
  </svg>
);

const CORE_VALUES = [
  { id: 'innovation', label: 'Innovation', renderIcon: (reduced: boolean) => <InnovationAnimatedIcon reduced={reduced} /> },
  { id: 'integrity', label: 'Integrity', renderIcon: (reduced: boolean) => <IntegrityAnimatedIcon reduced={reduced} /> },
  { id: 'excellence', label: 'Excellence', renderIcon: (reduced: boolean) => <ExcellenceAnimatedIcon reduced={reduced} /> },
  { id: 'collaboration', label: 'Collaboration', renderIcon: (reduced: boolean) => <CollaborationAnimatedIcon reduced={reduced} /> },
  { id: 'growth', label: 'Growth', renderIcon: (reduced: boolean) => <GrowthAnimatedIcon reduced={reduced} /> },
];

export const AboutPage: React.FC = () => {
  const { cms } = useCms();
  const prefersReduced = useReducedMotion();

  return (
    <>
      <PageMeta
        title={`About Us | ${cms.settings.company.name}`}
        description={`Discover ${cms.settings.company.legalName}, our integrated corporate model, vision, mission, and core values in Kelaniya, Sri Lanka.`}
        canonicalPath="/about"
      />

      {/* CLEAN WHITE EDITORIAL PROFILE MATCHING 360 - ABOUT US - UI DESIGN - V1 */}
      <section className="bg-white text-[#161616] pt-[108px] sm:pt-[132px] pb-14 sm:pb-20 px-4 sm:px-[5.5%]">
        <div className="max-w-[980px] mx-auto">
          {/* Headline */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            className="text-center max-w-[680px] mx-auto"
          >
            <h1
              className="text-[28px] sm:text-[38px] md:text-[42px] font-bold leading-[1.2] tracking-tight text-[#161616]"
              style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              Bringing Your Vision to Life
              <br />
              with <span className="italic font-semibold text-[#e51b32]">Expertise</span> and{' '}
              <span className="italic font-semibold text-[#e51b32]">Dedication.</span>
            </h1>
          </motion.div>

          {/* Hero Executive Skyline Photo */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.08, ease: EASE_CINEMATIC }}
            className="mt-7 sm:mt-9 rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-[0_22px_54px_-16px_rgba(0,0,0,0.28)] bg-[#111111] aspect-[16/9.4]"
          >
            <img
              src="/assets/aistudio/future-visions-business-technology-concept.jpg_c7a93b23.jpeg"
              alt="360 Management executive overlooking modern metropolitan skyline"
              fetchPriority="high"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Red Stats Bar */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            className="max-w-[780px] mx-auto mt-7 sm:mt-8 bg-[#e51b32] text-white rounded-[10px] py-4 sm:py-5 px-3 sm:px-4 grid grid-cols-2 sm:grid-cols-4 gap-y-4 text-center shadow-[0_14px_34px_-8px_rgba(229,27,50,0.45)]"
          >
            {ABOUT_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex flex-col items-center justify-center gap-1 px-3 ${
                  idx < ABOUT_STATS.length - 1 ? 'sm:border-r sm:border-white/55' : ''
                } ${idx % 2 === 0 ? 'border-r border-white/35 sm:border-r' : ''}`}
              >
                <b className="font-display text-[26px] sm:text-[32px] font-extrabold leading-none tabular-nums">
                  <AnimatedStatValue value={stat.value} durationMs={780 + idx * 90} />
                </b>
                <small className="font-display text-[9px] sm:text-[9.5px] font-bold tracking-[0.08em] uppercase text-white/95">
                  {stat.label}
                </small>
              </div>
            ))}
          </motion.div>

          {/* Our Journey */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            className="mt-12 sm:mt-14 max-w-[820px] mx-auto text-center space-y-4"
          >
            <h2
              className="text-[24px] sm:text-[28px] font-bold text-[#161616]"
              style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              Our <span className="text-[#e51b32]">Journey</span>
            </h2>

            <div className="space-y-4 text-[13.5px] sm:text-[14.5px] leading-[1.72] text-[#2c2c30] text-justify">
              <p>
                360 Management (Pvt) Ltd was established with a vision to simplify business
                management by bringing essential business solutions together under one corporate
                identity. We believe that every successful business needs more than just a great
                product or service. It requires effective marketing, efficient administration, strong
                financial management, and the right people to drive its success.
              </p>

              <p>
                With this vision, 360 Management developed a portfolio of four specialised brands:{' '}
                <strong className="font-bold text-[#161616]">
                  Rewave Studio, Nexcen, BizFin Corporate, and Hire Now Lanka
                </strong>
                , each focusing on a key area of business management.
              </p>

              <p>
                What started as a vision to deliver integrated business solutions has grown into a
                business ecosystem covering Marketing, Digital &amp; Administrative Solutions,
                Accounting &amp; Finance, and Human Resource Management.
              </p>

              <p>
                Through Rewave Studio, we help businesses build strong identities and connect with
                their audiences through creative marketing. Nexcen delivers digital and
                administrative solutions that support smarter business operations. BizFin Corporate
                provides professional accounting, financial, and corporate registration services,
                while Hire Now Lanka focuses on connecting businesses with the right talent and
                human resource solutions.
              </p>

              <p>
                Today, 360 Management continues to move forward with a commitment to innovation,
                collaboration, and business excellence. By bringing these four essential management
                functions together, we aim to become a trusted partner for businesses seeking
                sustainable growth and long-term success.
              </p>

              <p className="font-bold text-[#161616] pt-1 text-center">
                Our journey is not just about building brands; it is about building stronger
                businesses and creating a future full of possibilities.
              </p>
            </div>
          </motion.div>

          {/* Our Vision & Our Mission */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="rounded-[12px] bg-[#e51b32] text-white px-7 py-8 sm:px-9 sm:py-9 text-center shadow-[0_16px_38px_-12px_rgba(229,27,50,0.45)] flex flex-col justify-center"
            >
              <h3
                className="text-[20px] sm:text-[22px] font-bold mb-3"
                style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
              >
                Our Vision
              </h3>
              <p className="text-[13px] sm:text-[13.5px] leading-[1.68] text-white/95 text-justify">
                To become a leading integrated business solutions provider, empowering organisations
                to achieve sustainable growth, operational excellence, and long-term success through
                innovation and strategic collaboration.
              </p>
            </motion.article>

            <motion.article
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_CINEMATIC }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="rounded-[12px] bg-[#e51b32] text-white px-7 py-8 sm:px-9 sm:py-9 text-center shadow-[0_16px_38px_-12px_rgba(229,27,50,0.45)] flex flex-col justify-center"
            >
              <h3
                className="text-[20px] sm:text-[22px] font-bold mb-3"
                style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
              >
                Our Mission
              </h3>
              <p className="text-[13px] sm:text-[13.5px] leading-[1.68] text-white/95 text-justify">
                To deliver comprehensive, innovative, and reliable business management solutions
                through our specialised brands, supporting organisations in strengthening their
                marketing, digital operations, financial management, and human resource capabilities
                while creating lasting value for our clients and stakeholders.
              </p>
            </motion.article>
          </div>

          {/* Core Values (Matching Photo 6 Animated Red Circular Emblems) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="mt-14 sm:mt-16 text-center"
          >
            <h2
              className="text-[24px] sm:text-[28px] font-bold text-[#161616]"
              style={{ fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              Core <span className="text-[#e51b32]">Values</span>
            </h2>

            <div className="mt-9 flex flex-wrap items-start justify-center gap-x-6 gap-y-8 sm:gap-x-10 md:gap-x-12">
              {CORE_VALUES.map(({ id, label, renderIcon }, idx) => (
                <motion.div
                  key={id}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VIEWPORT_REVEAL}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_HOVER }}
                  whileHover={prefersReduced ? undefined : { y: -5, scale: 1.05 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  className="group flex flex-col items-center gap-3 w-[94px] sm:w-[114px] cursor-pointer"
                >
                  <span className="w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] rounded-full bg-[#e51b32] text-white flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(229,27,50,0.48)] group-hover:bg-[#d1152b] group-hover:shadow-[0_18px_36px_-8px_rgba(229,27,50,0.62)] transition-all duration-300">
                    {renderIcon(Boolean(prefersReduced))}
                  </span>
                  <span className="text-[13px] sm:text-[14px] font-medium text-[#161616]">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM ENQUIRY SECTION */}
      <EnquirySection
        eyebrowOverride="TAKE THE NEXT STEP FORWARD!"
        headingOverride="Let's Create New Opportunities for Your Business."
      />
    </>
  );
};
