'use client';

import { useIsDesktop, useMediaQuery } from '@/hooks/use-media-query';
import { Button } from '@/components/ui/button';
import { LetterGlowSweep } from '@/components/ui/letter-glow-sweep';
import { MobileBackground } from '@/components/ui/mobile-background';
import { HeroParticles } from '@/components/sections/hero-particles-loader';
import Image from 'next/image';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function Hero() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isDesktop = useIsDesktop();

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col px-6 relative sm:overflow-visible max-sm:min-h-[100svh] max-sm:pb-0"
      aria-labelledby="hero-headline"
    >
      {/* Solid dark background fallback */}
      <div className="absolute inset-0 bg-neutral-950 -z-30 sm:hidden" />

      {/* Desktop background image - wide hero background with living animation */}
      <div
        className="hidden sm:block absolute inset-0 pointer-events-none -z-20 overflow-hidden"
        style={{
          bottom: '-25svh',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 62%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 8%, black 62%, transparent 100%)',
        }}
      >
        <div className="absolute inset-0 hero-scale">
          <Image
            src="/images/hero-desktop.webp"
            alt=""
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-center pointer-events-none"
          />
        </div>
      </div>

      {/* Desktop floating particles - above background, below scrim */}
      {isDesktop && !reducedMotion && <HeroParticles />}

      {/* Mobile background image with seamless blending */}
      <div className="sm:hidden">
        <MobileBackground src="/images/hero-mobile.webp" objectPosition="bottom" />
      </div>

      {/* Ambient glow — near-invisible purple atmosphere */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-accent-purple/6 rounded-full blur-3xl -z-10"
        style={{ opacity: reducedMotion ? 0 : 0.12 }}
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto text-center mt-[33vh] sm:mt-[17vh] max-sm:mt-[25vh] relative z-10">
        {/* Soft dark radial gradient behind text block on mobile */}
        <div
          className="absolute left-0 right-0 -top-20 -bottom-20 sm:hidden -z-10"
          style={{
            background: 'radial-gradient(closest-side, rgba(7,6,11,0.65) 0%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        {/* Dark radial scrim behind text block on desktop */}
        <div
          className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none -z-10"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(10,10,10,0.65) 0%, rgba(10,10,10,0.35) 45%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        {/* Headline */}
        <h1
          id="hero-headline"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1.05] tracking-tight"
        >
          <LetterGlowSweep text="StormD3v" />
        </h1>

        {/* Subline */}
        <p className="text-xl md:text-2xl mb-12 max-w-xl mx-auto leading-relaxed text-pretty">
          <span className="text-neutral-200 sm:hidden" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            Long-term ideas, designed and built inside Storm-OS.
          </span>
          <span className="hidden sm:block text-neutral-400" style={{ textShadow: '0 2px 16px rgba(0,0,0,0.8)' }}>
            Long-term ideas, designed and built inside Storm-OS.
          </span>
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            variant="secondary"
            className="bg-accent-purple text-white font-bold rounded-lg shadow-[0_0_24px_rgba(168,85,247,0.5)] hover:shadow-[0_0_32px_rgba(168,85,247,0.7)] hover-ripple"
            onClick={() => scrollTo('building')}
            aria-label="See what is being built"
          >
            The work
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="bg-transparent border border-accent-purple text-white shadow-[0_0_24px_rgba(168,85,247,0.5)] hover:shadow-[0_0_32px_rgba(168,85,247,0.7)] hover-ripple"
            onClick={() => scrollTo('contact')}
            aria-label="Get in touch"
          >
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}
