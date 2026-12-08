import { useState } from 'react';

export type TechnicalPlateVariant =
  | 'hero-installation'
  | 'service-install'
  | 'service-upgrade'
  | 'service-maintenance'
  | 'service-inspection'
  | 'service-alarm'
  | 'extinguisher-abc'
  | 'extinguisher-co2'
  | 'alarm-panel'
  | 'sprinkler-head'
  | 'hose-reel'
  | 'fire-pump'
  | 'pillar-hydrant'
  | 'fm200-rack'
  | 'project-warehouse'
  | 'project-tower'
  | 'project-residential'
  | 'project-plant'
  | 'project-hotel'
  | 'project-coldstorage'
  | 'about-team'
  | 'blog-guide';

interface SiteImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: TechnicalPlateVariant;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

function TechnicalPlate({
  variant = 'hero-installation',
  alt,
}: {
  variant?: TechnicalPlateVariant;
  alt: string;
}) {
  const isDarkPlate =
    variant === 'hero-installation' ||
    variant === 'fire-pump' ||
    variant === 'project-warehouse' ||
    variant === 'project-plant';

  const bg = isDarkPlate ? '#1C1F24' : '#F7F6F3';
  const strokeMain = isDarkPlate ? '#E3E1DC' : '#1C1F24';
  const strokeSub = isDarkPlate ? '#5B6470' : '#B8B4AC';

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-full h-full flex items-center justify-center relative overflow-hidden select-none"
      style={{ backgroundColor: bg }}
    >
      {/* Architectural CAD grid lines */}
      <svg
        viewBox="0 0 640 480"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}`}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke={strokeSub}
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />
          </pattern>
        </defs>
        <rect width="640" height="480" fill={`url(#grid-${variant})`} />

        {/* Outer technical border */}
        <rect
          x="24"
          y="24"
          width="592"
          height="432"
          fill="none"
          stroke={strokeSub}
          strokeWidth="1"
          strokeOpacity="0.65"
        />

        {/* Subject-specific crisp CAD schematic */}
        {(variant === 'extinguisher-abc' || variant === 'extinguisher-co2') && (
          <g transform="translate(220, 70)">
            {/* Cylinder body */}
            <rect
              x="56"
              y="92"
              width="88"
              height="220"
              rx="18"
              fill={variant === 'extinguisher-abc' ? '#E4572E' : '#3F3E40'}
              stroke={strokeMain}
              strokeWidth="2.5"
            />
            <rect x="74" y="138" width="52" height="96" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="1.5" />
            <line x1="84" y1="158" x2="116" y2="158" stroke="#1C1F24" strokeWidth="2.5" />
            <line x1="84" y1="172" x2="116" y2="172" stroke="#5B6470" strokeWidth="1.5" />
            <line x1="84" y1="186" x2="108" y2="186" stroke="#5B6470" strokeWidth="1.5" />
            <rect x="84" y="202" width="32" height="16" fill="#F5A524" />
            {/* Valve & lever */}
            <rect x="88" y="66" width="24" height="26" fill="#1C1F24" />
            <path d="M72 68 L138 56 L138 66 L72 76 Z" fill="#1C1F24" />
            <circle cx="100" cy="78" r="9" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="2" />
            <line x1="100" y1="78" x2="105" y2="73" stroke="#E4572E" strokeWidth="2" />
            {/* Hose & horn */}
            <path
              d="M72 80 C34 90, 32 175, 42 252"
              fill="none"
              stroke="#1C1F24"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {variant === 'extinguisher-co2' ? (
              <polygon points="32,250 52,250 62,298 22,298" fill="#1C1F24" />
            ) : (
              <rect x="34" y="250" width="16" height="32" rx="3" fill="#1C1F24" />
            )}
          </g>
        )}

        {(variant === 'alarm-panel' || variant === 'service-alarm') && (
          <g transform="translate(150, 80)">
            <rect
              x="20"
              y="20"
              width="300"
              height="280"
              fill="#FFFFFF"
              stroke="#1C1F24"
              strokeWidth="2.5"
            />
            <rect x="44" y="46" width="252" height="78" fill="#1C1F24" />
            <rect x="58" y="60" width="142" height="50" fill="#F7F6F3" />
            <line x1="68" y1="76" x2="178" y2="76" stroke="#1C1F24" strokeWidth="2" />
            <line x1="68" y1="92" x2="152" y2="92" stroke="#E4572E" strokeWidth="2" />
            <circle cx="228" cy="74" r="7" fill="#E4572E" />
            <circle cx="254" cy="74" r="7" fill="#F5A524" />
            <circle cx="280" cy="74" r="7" fill="#5B6470" />
            {/* Zone matrix grid */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={48 + col * 50}
                  y={148 + row * 28}
                  width="38"
                  height="16"
                  fill={row === 0 && col === 0 ? '#E4572E' : '#F7F6F3'}
                  stroke="#5B6470"
                  strokeWidth="1.2"
                />
              ))
            )}
            <line x1="170" y1="300" x2="170" y2="355" stroke="#E4572E" strokeWidth="3" />
            <line x1="110" y1="300" x2="110" y2="355" stroke="#1C1F24" strokeWidth="2" />
            <line x1="230" y1="300" x2="230" y2="355" stroke="#1C1F24" strokeWidth="2" />
          </g>
        )}

        {(variant === 'sprinkler-head' || variant === 'service-install') && (
          <g transform="translate(110, 75)">
            {/* Main pipe header */}
            <rect x="20" y="38" width="380" height="24" fill="#3F3E40" stroke={strokeMain} strokeWidth="2" />
            <rect x="188" y="62" width="44" height="32" fill="#5B6470" stroke={strokeMain} strokeWidth="2" />
            {/* Sprinkler body */}
            <path d="M196 94 L224 94 L218 128 L202 128 Z" fill="#F5A524" stroke="#1C1F24" strokeWidth="2" />
            {/* Frame arms */}
            <path d="M202 128 C176 155, 176 205, 198 228" fill="none" stroke="#F5A524" strokeWidth="6" />
            <path d="M218 128 C244 155, 244 205, 222 228" fill="none" stroke="#F5A524" strokeWidth="6" />
            {/* Glass thermal bulb */}
            <rect x="205" y="142" width="10" height="68" rx="5" fill="#E4572E" stroke="#1C1F24" strokeWidth="1.5" />
            {/* Deflector plate */}
            <rect x="170" y="226" width="80" height="10" fill="#1C1F24" />
            {/* Spray distribution arc lines */}
            <path d="M160 250 Q105 280 75 322" fill="none" stroke="#E4572E" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M210 250 L210 330" fill="none" stroke="#E4572E" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M260 250 Q315 280 345 322" fill="none" stroke="#E4572E" strokeWidth="2" strokeDasharray="6 6" />
          </g>
        )}

        {(variant === 'hose-reel' || variant === 'pillar-hydrant' || variant === 'service-inspection') && (
          <g transform="translate(150, 75)">
            <circle cx="170" cy="165" r="118" fill="#E4572E" stroke={strokeMain} strokeWidth="3" />
            <circle cx="170" cy="165" r="92" fill="none" stroke="#1C1F24" strokeWidth="14" />
            <circle cx="170" cy="165" r="66" fill="none" stroke="#3F3E40" strokeWidth="12" />
            <circle cx="170" cy="165" r="34" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="3" />
            <line x1="170" y1="47" x2="170" y2="283" stroke="#FFFFFF" strokeWidth="3" />
            <line x1="52" y1="165" x2="288" y2="165" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="288" y="145" width="44" height="40" fill="#1C1F24" />
            <rect x="332" y="154" width="28" height="22" fill="#F5A524" stroke="#1C1F24" strokeWidth="2" />
          </g>
        )}

        {(variant === 'hero-installation' ||
          variant === 'fire-pump' ||
          variant === 'service-maintenance' ||
          variant === 'service-upgrade' ||
          variant === 'project-warehouse' ||
          variant === 'project-plant') && (
          <g transform="translate(80, 90)">
            {/* Pump & riser manifold architectural schematic */}
            <rect x="20" y="240" width="440" height="26" fill="#3F3E40" stroke={strokeMain} strokeWidth="2" />
            {/* Main electric pump */}
            <rect x="55" y="140" width="130" height="100" fill="#E4572E" stroke={strokeMain} strokeWidth="2.5" />
            <circle cx="120" cy="190" r="32" fill="#1C1F24" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="120" cy="190" r="12" fill="#F5A524" />
            {/* Diesel / controller cabinet */}
            <rect x="220" y="100" width="110" height="140" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="2.5" />
            <rect x="240" y="122" width="70" height="36" fill="#1C1F24" />
            <circle cx="255" cy="178" r="7" fill="#E4572E" />
            <circle cx="278" cy="178" r="7" fill="#F5A524" />
            <circle cx="301" cy="178" r="7" fill="#5B6470" />
            {/* Jockey pump & header riser */}
            <rect x="365" y="160" width="60" height="80" fill="#5B6470" stroke={strokeMain} strokeWidth="2" />
            <path d="M120 140 L120 50 L430 50" fill="none" stroke="#E4572E" strokeWidth="14" />
            <path d="M395 160 L395 50" fill="none" stroke="#E3E1DC" strokeWidth="8" />
            {/* Pressure gauge */}
            <circle cx="245" cy="50" r="20" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="2.5" />
            <line x1="245" y1="50" x2="257" y2="39" stroke="#E4572E" strokeWidth="2.5" />
          </g>
        )}

        {(variant === 'fm200-rack' ||
          variant === 'project-tower' ||
          variant === 'project-residential' ||
          variant === 'project-hotel' ||
          variant === 'project-coldstorage' ||
          variant === 'about-team' ||
          variant === 'blog-guide') && (
          <g transform="translate(105, 80)">
            {/* Multi-cylinder / multi-zone architectural elevation */}
            {[0, 1, 2].map((idx) => (
              <g key={idx} transform={`translate(${idx * 130}, 0)`}>
                <rect
                  x="30"
                  y="75"
                  width="86"
                  height="210"
                  rx="14"
                  fill={idx === 1 ? '#E4572E' : '#3F3E40'}
                  stroke={strokeMain}
                  strokeWidth="2.5"
                />
                <rect x="46" y="115" width="54" height="72" fill="#FFFFFF" stroke="#1C1F24" strokeWidth="1.5" />
                <line x1="56" y1="138" x2="90" y2="138" stroke="#1C1F24" strokeWidth="2" />
                <line x1="56" y1="154" x2="84" y2="154" stroke="#5B6470" strokeWidth="1.5" />
                <rect x="61" y="45" width="24" height="30" fill="#F5A524" stroke="#1C1F24" strokeWidth="2" />
                <line x1="73" y1="45" x2="73" y2="18" stroke={strokeMain} strokeWidth="4" />
              </g>
            ))}
            <line x1="65" y1="18" x2="385" y2="18" stroke="#E4572E" strokeWidth="6" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function SiteImage({
  src,
  alt,
  width,
  height,
  variant = 'hero-installation',
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#F7F6F3] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className={`w-full h-full ${imgClassName}`}>
          <TechnicalPlate variant={variant} alt={alt} />
        </div>
      )}
    </div>
  );
}
