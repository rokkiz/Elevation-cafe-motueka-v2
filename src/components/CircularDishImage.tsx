import React from 'react';

interface CircularDishImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  transparentCutout?: boolean;
  imageScale?: number;
}

export const CircularDishImage: React.FC<CircularDishImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  transparentCutout = false,
  imageScale,
}) => {
  if (transparentCutout) {
    const scaleVal = imageScale ?? 1.06;
    return (
      <div className={`relative aspect-square flex items-center justify-center ${className}`}>
        {/* Lightweight radial ground shadow — avoids expensive per-frame CSS filter drop-shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10%] rounded-full"
          style={{
            background:
              'radial-gradient(circle at 50% 56%, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.28) 52%, transparent 74%)',
            transform: 'translateY(8%)',
          }}
        />
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          style={{ transform: `scale(${scaleVal})` }}
          className={`relative z-10 w-full h-full object-contain object-center select-none pointer-events-none ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-square rounded-full overflow-hidden shadow-[0_28px_60px_-12px_rgba(0,0,0,0.85),0_12px_24px_-8px_rgba(0,0,0,0.65)] ring-1 ring-ink/10 bg-panel ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        className={`w-full h-full object-cover object-center rounded-full select-none pointer-events-none ${imgClassName}`}
        style={{ transform: `scale(${imageScale ?? 1.16})` }}
      />
      {/* Subtle overhead vignette rim for cohesive dark-table integration */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-ink/10"
        style={{
          background:
            'radial-gradient(circle at center, transparent 62%, rgba(13, 15, 20, 0.32) 100%)',
        }}
      />
    </div>
  );
};
