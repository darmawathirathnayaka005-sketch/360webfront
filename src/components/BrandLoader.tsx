import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface BrandLoaderProps {
  variant?: 'splash' | 'route';
}

const PETAL_COUNT = 10;

function createPetalPath(index: number, total = PETAL_COUNT): string {
  const center = 60;
  const innerR = 14.5;
  const outerR = 40;
  const stepAngle = (Math.PI * 2) / total;
  const baseAngle = index * stepAngle - Math.PI / 2;
  const halfInner = 0.145;
  const halfOuter = 0.185;

  const p1x = center + innerR * Math.cos(baseAngle - halfInner);
  const p1y = center + innerR * Math.sin(baseAngle - halfInner);
  const p2x = center + outerR * Math.cos(baseAngle - halfOuter);
  const p2y = center + outerR * Math.sin(baseAngle - halfOuter);
  const p3x = center + outerR * Math.cos(baseAngle + halfOuter);
  const p3y = center + outerR * Math.sin(baseAngle + halfOuter);
  const p4x = center + innerR * Math.cos(baseAngle + halfInner);
  const p4y = center + innerR * Math.sin(baseAngle + halfInner);

  return `M ${p1x.toFixed(2)} ${p1y.toFixed(2)} L ${p2x.toFixed(2)} ${p2y.toFixed(
    2
  )} A ${outerR} ${outerR} 0 0 1 ${p3x.toFixed(2)} ${p3y.toFixed(2)} L ${p4x.toFixed(
    2
  )} ${p4y.toFixed(2)} A ${innerR} ${innerR} 0 0 0 ${p1x.toFixed(2)} ${p1y.toFixed(2)} Z`;
}

const PETAL_PATHS = Array.from({ length: PETAL_COUNT }, (_, i) => createPetalPath(i));

/**
 * Pure-coded kinetic vector loader inspired by the 360 Management 10-blade aperture
 * and orbiting compass-arrow emblem. Never displays a static PNG file.
 */
export const BrandApertureMark: React.FC<{ size?: number }> = ({ size = 96 }) => {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      aria-label="Loading 360 Management"
      role="status"
    >
      {/* Subtle Crimson Ambient Glow */}
      <motion.span
        aria-hidden="true"
        animate={prefersReduced ? undefined : { scale: [0.92, 1.12, 0.92], opacity: [0.28, 0.55, 0.28] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'radial-gradient(circle at center, rgba(229,27,50,0.42) 0%, rgba(229,27,50,0.1) 52%, transparent 74%)',
        }}
      />

      <svg viewBox="0 0 120 120" className="relative z-10 w-full h-full overflow-visible">
        {/* Faint Orbital Path Ring */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="rgba(229,27,50,0.22)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />

        {/* Dynamic Progress Sweep Arc */}
        <motion.circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#e51b32"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="78 240"
          animate={prefersReduced ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Rotating & Rippling 10-Blade 360 Aperture */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '60px 60px' }}
        >
          {PETAL_PATHS.map((d, idx) => (
            <motion.path
              key={idx}
              d={d}
              fill="#e51b32"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      opacity: [0.48, 1, 0.48],
                      scale: [0.96, 1.03, 0.96],
                    }
              }
              transition={{
                duration: 1.4,
                repeat: Infinity,
                delay: idx * 0.11,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '60px 60px' }}
            />
          ))}
        </motion.g>

        {/* Precision Center Core Ring */}
        <circle
          cx="60"
          cy="60"
          r="11.5"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />

        {/* Orbiting Satellite Compass-Arrow Badge */}
        <motion.g
          animate={prefersReduced ? undefined : { rotate: [0, 360] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '60px 60px' }}
        >
          <g transform="translate(95.4, 24.6)">
            <circle cx="0" cy="0" r="8.4" fill="#e51b32" stroke="#080808" strokeWidth="1.6" />
            <path
              d="M -3.4 -0.4 L 3.8 -3.4 L 0.8 3.8 L -0.1 0.5 Z"
              fill="#FFFFFF"
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
};

export const BrandLoader: React.FC<BrandLoaderProps> = ({ variant = 'route' }) => {
  if (variant === 'splash') {
    return (
      <div
        className="fixed inset-0 z-[80] flex flex-col items-center justify-center px-6 select-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #30050b 0%, #120306 45%, #080808 100%)',
        }}
      >
        <BrandApertureMark size={104} />
      </div>
    );
  }

  return (
    <div className="min-h-[68vh] bg-[#080808] flex items-center justify-center px-6">
      <BrandApertureMark size={84} />
    </div>
  );
};
