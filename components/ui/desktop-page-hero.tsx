'use client';

import { useMemo } from 'react';
import { useIsDesktop, useMediaQuery } from '@/hooks/use-media-query';
import Image from 'next/image';

interface DesktopPageHeroProps {
  src: string;
  alt?: string;
}

export function DesktopPageHero({ src, alt = '' }: DesktopPageHeroProps) {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isDesktop = useIsDesktop();

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const isLeft = i % 2 === 0;
        return {
          key: i,
          left: isLeft ? `${8 + Math.random() * 24}%` : `${68 + Math.random() * 24}%`,
          top: `${40 + Math.random() * 55}%`,
          size: 4 + Math.random() * 2,
          duration: 12 + Math.random() * 8,
          delay: Math.random() * 5,
          color: Math.random() > 0.5 ? 'rgba(167, 139, 250,' : 'rgba(96, 165, 250,',
          opacity: 0.5 + Math.random() * 0.5,
        };
      }),
    []
  );

  return (
    <div
      className="hidden sm:block absolute top-0 left-0 right-0 h-[110svh] overflow-hidden pointer-events-none"
      style={{
        zIndex: -15,
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 50%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 50%, transparent 100%)',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-[8%] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #0a0a0a, transparent)' }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 hero-scale">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover object-top pointer-events-none"
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to right, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0.45) 35%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {isDesktop && !reducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
          {particles.map((p) => (
            <div
              key={p.key}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: `${p.color}${p.opacity})`,
                boxShadow: `0 0 10px 2px ${p.color}${p.opacity})`,
                animation: `hero-particle ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
