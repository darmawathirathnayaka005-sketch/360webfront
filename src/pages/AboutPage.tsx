import React from 'react';
import { Handshake, Puzzle, Share2, TrendingUp, Trophy } from 'lucide-react';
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

const CORE_VALUES = [
  { id: 'innovation', label: 'Innovation', Icon: Puzzle },
  { id: 'integrity', label: 'Integrity', Icon: Share2 },
  { id: 'excellence', label: 'Excellence', Icon: Trophy },
  { id: 'collaboration', label: 'Collaboration', Icon: Handshake },
  { id: 'growth', label: 'Growth', Icon: TrendingUp },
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

          {/* Core Values */}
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

            <div className="mt-8 flex flex-wrap items-start justify-center gap-6 sm:gap-10 md:gap-12">
              {CORE_VALUES.map(({ id, label, Icon }, idx) => (
                <motion.div
                  key={id}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={VIEWPORT_REVEAL}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_HOVER }}
                  whileHover={prefersReduced ? undefined : { y: -4, scale: 1.04 }}
                  className="group flex flex-col items-center gap-3 w-[96px] sm:w-[112px]"
                >
                  <span className="w-[74px] h-[74px] sm:w-[86px] sm:h-[86px] rounded-full bg-[#e51b32] text-white flex items-center justify-center shadow-[0_12px_28px_-8px_rgba(229,27,50,0.5)] group-hover:bg-[#cc1428] transition-colors duration-250">
                    <Icon className="w-8 h-8 sm:w-9 sm:h-9 stroke-[1.75]" aria-hidden="true" />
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
