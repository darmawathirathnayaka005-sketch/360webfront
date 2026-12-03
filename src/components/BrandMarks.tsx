import React from 'react';
import {
  BRAND_LOGO_REGISTRY,
  type BrandLogoVariant,
  type BrandSurfaceTone,
  resolveBrandLogoPng,
} from '../config/brandLogos';
import { useCms } from '../context/CmsContext';
import { AutoFitLogo } from './AutoFitLogo';

interface LogoProps {
  className?: string;
  tone?: 'dark' | 'light' | 'mono-dark';
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

const PARENT_LOGO_PNG = BRAND_LOGO_REGISTRY['360'].png!;

const SIZE_CLASSES = {
  xs: 'w-[128px] h-[29px]',
  sm: 'w-[156px] h-[35px]',
  md: 'w-[196px] h-[44px]',
  lg: 'w-[228px] h-[51px]',
} as const;

/**
 * Official 360 Management square emblem (uses the dedicated standalone square PNG for red/original).
 */
export const Logo360Mark: React.FC<{
  className?: string;
  variant?: 'red' | 'white' | 'black';
}> = ({ className = 'w-9 h-9', variant = 'red' }) => {
  if (variant === 'red' && PARENT_LOGO_PNG.icon) {
    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
        aria-hidden="true"
      >
        <img
          src={PARENT_LOGO_PNG.icon}
          alt=""
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain pointer-events-none"
        />
      </span>
    );
  }

  const src = variant === 'white' ? PARENT_LOGO_PNG.white : PARENT_LOGO_PNG.black;

  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <img
        src={src}
        alt=""
        draggable={false}
        referrerPolicy="no-referrer"
        className="absolute max-w-none w-[622%] h-[622%] -left-[91%] -top-[261%] object-contain pointer-events-none"
      />
    </span>
  );
};

/**
 * Official 360 Management full horizontal logo lockup using the hardcoded official brand PNG assets.
 */
export const BrandWordmark360: React.FC<LogoProps> = ({
  className = '',
  tone = 'light',
  size = 'md',
}) => {
  let companyName = '360 Management — Solutions Beyond Boundaries';
  try {
    const { cms } = useCms();
    companyName = `${cms.settings.company.name} — ${cms.settings.company.tagline}`;
  } catch {
    // Allow rendering outside CmsProvider cleanly
  }

  const src =
    tone === 'light'
      ? PARENT_LOGO_PNG.white
      : tone === 'mono-dark'
      ? PARENT_LOGO_PNG.black
      : PARENT_LOGO_PNG.original;

  return (
    <span
      className={`relative inline-block overflow-hidden shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={src}
        alt={companyName}
        draggable={false}
        referrerPolicy="no-referrer"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[141.5%] max-w-none h-auto object-contain pointer-events-none"
      />
    </span>
  );
};

/**
 * Official brand logo mark component.
 * Automatically trims uneven transparent margins and centers uploaded brand logos via AutoFitLogo,
 * and falls back cleanly to official bundled assets or geometric marks.
 */
export const BrandLogoMark: React.FC<{
  brandId: string;
  className?: string;
  tone?: BrandSurfaceTone;
  variant?: 'auto' | BrandLogoVariant;
  preferHorizontal?: boolean;
  customLightUrl?: string;
  customDarkUrl?: string;
  altName?: string;
  align?: 'center' | 'left';
}> = ({
  brandId,
  className = 'w-12 h-12',
  tone = 'light',
  variant = 'auto',
  preferHorizontal = false,
  customLightUrl,
  customDarkUrl,
  altName,
  align = 'center',
}) => {
  const customSrc =
    tone === 'light'
      ? customLightUrl || customDarkUrl
      : customDarkUrl || customLightUrl;

  if (customSrc) {
    const registryEntry = resolveBrandLogoPng(brandId, tone, variant, preferHorizontal);
    return (
      <AutoFitLogo
        src={customSrc}
        alt={`${altName || registryEntry?.brandName || brandId} official logo`}
        className={className}
        align={align}
      />
    );
  }

  const resolved = resolveBrandLogoPng(brandId, tone, variant, preferHorizontal);

  if (preferHorizontal) {
    const ink = tone === 'light' ? '#FFFFFF' : '#151518';
    const subInk = tone === 'light' ? 'rgba(255,255,255,0.86)' : '#44444a';

    if (brandId === 'rewave-studio') {
      return (
        <span
          className={`inline-flex items-center gap-3.5 select-none ${className}`}
          aria-label="Rewave Studio official logo"
        >
          <svg
            viewBox="0 0 64 56"
            className="h-[44px] sm:h-[52px] w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 9C10 3 18 3 24 9C30 15 38 15 44 9C50 3 56 3 60 7V19C56 15 50 15 44 21C38 27 30 27 24 21C18 15 10 15 4 21V9Z"
              fill={ink}
            />
            <path
              d="M4 25C10 19 18 19 24 25C30 31 38 31 44 25C50 19 56 19 60 23V35C56 31 50 31 44 37C38 43 30 43 24 37C18 31 10 31 4 37V25Z"
              fill={ink}
            />
            <path
              d="M4 41C10 35 18 35 24 41C30 47 38 47 44 41C50 35 56 35 60 39V51C56 47 50 47 44 53C38 59 30 59 24 53C18 47 10 47 4 53V41Z"
              fill={ink}
            />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span
              className="text-[22px] sm:text-[26px] font-semibold tracking-tight"
              style={{ color: ink, fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              Rewave
            </span>
            <span
              className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.28em] mt-1"
              style={{ color: subInk, fontFamily: "'Poppins', sans-serif" }}
            >
              STUDIO
            </span>
          </span>
        </span>
      );
    }

    if (brandId === 'nexcen') {
      return (
        <span
          className={`inline-flex items-center gap-3.5 select-none ${className}`}
          aria-label="NEXCEN official logo"
        >
          <svg
            viewBox="0 0 60 60"
            className="h-[44px] sm:h-[52px] w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path d="M28 6H18C11.373 6 6 11.373 6 18V28H28V6Z" fill={ink} />
            <path d="M32 6H42C48.627 6 54 11.373 54 18V28H32V6Z" fill={ink} />
            <path d="M6 32H28V54H18C11.373 54 6 48.627 6 42V32Z" fill={ink} />
            <path d="M32 32H54V42C54 48.627 48.627 54 42 54H32V32Z" fill={ink} />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span
              className="text-[22px] sm:text-[26px] font-medium tracking-[0.06em]"
              style={{ color: ink, fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              NEXCEN
            </span>
            <span
              className="text-[7.5px] sm:text-[8.5px] font-semibold tracking-[0.14em] mt-1"
              style={{ color: subInk, fontFamily: "'Poppins', sans-serif" }}
            >
              BUILD BEYOND LIMITS
            </span>
          </span>
        </span>
      );
    }

    if (brandId === 'bizfin-corporate') {
      return (
        <span
          className={`inline-flex items-center gap-3.5 select-none ${className}`}
          aria-label="BizFin Corporate official logo"
        >
          <svg
            viewBox="0 0 80 56"
            className="h-[40px] sm:h-[48px] w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 15H17.5L27.5 39L38 14L49.5 39L60.5 14H74"
              stroke={ink}
              strokeWidth="10"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span
              className="text-[22px] sm:text-[26px] font-medium tracking-tight"
              style={{ color: ink, fontFamily: "'Poppins', 'Montserrat', sans-serif" }}
            >
              BizFin
            </span>
            <span
              className="text-[10.5px] sm:text-[11.5px] font-normal tracking-[0.2em] mt-1"
              style={{ color: subInk, fontFamily: "'Poppins', sans-serif" }}
            >
              Corporate
            </span>
          </span>
        </span>
      );
    }

    if (brandId === 'hire-now-lanka') {
      return (
        <span
          className={`inline-flex items-center gap-3.5 select-none ${className}`}
          aria-label="Hire Now Lanka official logo"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-[48px] sm:h-[56px] w-auto shrink-0"
            fill="none"
            aria-hidden="true"
          >
            {/* Top person node */}
            <circle cx="32" cy="14" r="5" stroke={ink} strokeWidth="3.5" />
            <path
              d="M22 20L32 29L42 20"
              stroke={ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Left person node */}
            <circle cx="15" cy="30" r="5" stroke={ink} strokeWidth="3.5" />
            <path
              d="M6 36L16 45L26 36"
              stroke={ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right person node */}
            <circle cx="49" cy="30" r="5" stroke={ink} strokeWidth="3.5" />
            <path
              d="M38 36L48 45L58 36"
              stroke={ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Bottom person node */}
            <circle cx="32" cy="44" r="5" stroke={ink} strokeWidth="3.5" />
            <path
              d="M22 50L32 59L42 50"
              stroke={ink}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="flex flex-col leading-none text-left">
            <span
              className="text-[9px] sm:text-[10px] font-semibold tracking-[0.28em]"
              style={{ color: subInk, fontFamily: "'Poppins', sans-serif" }}
            >
              HIRE NOW
            </span>
            <span
              className="text-[22px] sm:text-[26px] font-black tracking-tight mt-0.5"
              style={{ color: ink, fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
            >
              LANKA
            </span>
          </span>
        </span>
      );
    }
  }

  if (resolved) {
    if (resolved.isHorizontalLockup && brandId === 'rewave-studio') {
      return (
        <span
          className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none w-[112px] h-[34px] ${className}`}
        >
          <img
            src={resolved.src}
            alt={`${resolved.brandName} official logo`}
            loading="lazy"
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-[178%] max-w-none h-auto object-contain pointer-events-none"
          />
        </span>
      );
    }

    if (resolved.isHorizontalLockup && (brandId === '360' || brandId === '360-management')) {
      return <Logo360Mark className={className} variant={tone === 'light' ? 'white' : 'red'} />;
    }

    return (
      <span
        className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      >
        <img
          src={resolved.src}
          alt={`${resolved.brandName} official logo`}
          loading="lazy"
          draggable={false}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-contain pointer-events-none ${
            resolved.squareScaleClass ?? ''
          }`}
        />
      </span>
    );
  }

  const strokeColor = tone === 'light' ? '#FFFFFF' : '#111111';

  switch (brandId) {
    case 'nexcen':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="10" width="19" height="19" rx="3" fill={strokeColor} />
          <rect x="35" y="10" width="19" height="19" rx="3" fill="#E51B2A" />
          <rect x="10" y="35" width="19" height="19" rx="3" fill={strokeColor} opacity="0.82" />
          <rect x="35" y="35" width="19" height="19" rx="3" fill={strokeColor} />
        </svg>
      );
    case 'bizfin-corporate':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 44L22 22L32 38L44 18L54 28"
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="18" r="4.5" fill="#E51B2A" />
          <path
            d="M10 52H54"
            stroke={strokeColor}
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'rewave-events':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <polygon
            points="32,10 54,48 10,48"
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="6" fill="#E51B2A" />
          <path
            d="M18 54H46"
            stroke={strokeColor}
            strokeOpacity="0.45"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'hurry-up':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 22H48L43 42H19L12 22Z"
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M8 16H16" stroke="#E51B32" strokeWidth="4" strokeLinecap="round" />
          <circle cx="23" cy="50" r="3.5" fill={strokeColor} />
          <circle cx="40" cy="50" r="3.5" fill="#E51B32" />
        </svg>
      );
    default:
      return <Logo360Mark className={className} variant={tone === 'light' ? 'white' : 'red'} />;
  }
};
