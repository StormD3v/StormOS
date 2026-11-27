'use client';

import dynamic from 'next/dynamic';

export const HeroParticles = dynamic(() => import('./hero-particles').then((m) => m.HeroParticles), { ssr: false });
