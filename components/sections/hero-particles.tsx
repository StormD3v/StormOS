'use client';

import { useMemo } from 'react';

export function HeroParticles() {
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
    <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: -15 }}>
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
  );
}
