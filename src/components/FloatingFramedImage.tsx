import { SiteImage, TechnicalPlateVariant } from './SiteImage';

interface FloatingFramedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: TechnicalPlateVariant;
  offsetSide?: 'left' | 'right';
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
}

export function FloatingFramedImage({
  src,
  alt,
  width,
  height,
  variant = 'hero-installation',
  offsetSide = 'right',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
}: FloatingFramedImageProps) {
  const frameOffsetClass =
    offsetSide === 'right'
      ? 'translate-x-4 translate-y-4 sm:translate-x-5 sm:translate-y-5'
      : '-translate-x-4 translate-y-4 sm:-translate-x-5 sm:translate-y-5';

  const containerMarginClass =
    offsetSide === 'right' ? 'mr-4 mb-4 sm:mr-5 sm:mb-5' : 'ml-4 mb-4 sm:ml-5 sm:mb-5';

  return (
    <div className={`relative ${containerMarginClass}`}>
      {/* Thin outline frame floating behind the main image */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-2 border-[#1C1F24] pointer-events-none ${frameOffsetClass}`}
      />
      <div className={`relative z-10 border border-[#E3E1DC] bg-white ${aspectClass}`}>
        <SiteImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          variant={variant}
          loading={loading}
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
