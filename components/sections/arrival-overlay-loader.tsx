'use client';

import dynamic from 'next/dynamic';

const ArrivalOverlay = dynamic(() => import('./arrival-overlay').then((m) => m.ArrivalOverlay), { ssr: false });

export function ArrivalOverlayLoader() {
  return <ArrivalOverlay />;
}
