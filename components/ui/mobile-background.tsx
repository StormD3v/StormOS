'use client';

import Image from 'next/image';

interface MobileBackgroundProps {
  src: string;
  objectPosition?: 'center' | 'bottom';
  effects?: 'embers' | 'none';
  priority?: boolean;
  extend?: boolean;
}

const EMBERS = Array.from({ length: 6 }, (_, i) => ({
  size: 2 + (i % 3),
  left: 22 + ((i * 37) % 56),
  color: i % 2 === 0 ? 'rgba(251,191,36,0.6)' : 'rgba(191,90,242,0.6)',
  duration: 10 + (i % 5) * 2,
  delay: (i * 1.7) % 8,
}));

export function MobileBackground({ src, objectPosition = 'center', effects = 'none', priority = false, extend = true }: MobileBackgroundProps) {
  const objectClass = objectPosition === 'bottom' ? 'object-bottom' : 'object-center';

  return (
    <div className={`absolute inset-0 -z-20 ${extend ? '-top-24 -bottom-24' : ''}`}>
      <div className="absolute inset-0">
        <Image
          src={src}
          alt=""
          aria-hidden="true"
          fill
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          sizes="(max-width: 639px) 100vw, 900px"
          className={`object-cover pointer-events-none mobile-background-image ${objectClass}`}
        />
      </div>

      {effects === 'embers' && (
        <div className="hidden sm:block absolute inset-0 pointer-events-none">
          <div
            className="absolute w-1 h-20 rounded-full blur-sm mix-blend-screen"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), transparent)',
              top: '20%',
              left: '15%',
              animation: 'waterfallShimmer 4s ease-in-out infinite',
            }}
            aria-hidden="true"
          />
          {EMBERS.map((ember, i) => (
            <div
              key={i}
              className="absolute rounded-full blur-sm"
              style={{
                width: ember.size,
                height: ember.size,
                background: ember.color,
                bottom: '5%',
                left: `${ember.left}%`,
                animation: `emberFloat ${ember.duration}s ease-out infinite`,
                animationDelay: `${ember.delay}s`,
              }}
              aria-hidden="true"
            />
          ))}
        </div>
      )}
    </div>
  );
}
