'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const WaitlistForm = dynamic(() => import('./waitlist-form').then((m) => m.WaitlistForm), { ssr: false });
const ContactForm = dynamic(() => import('./contact-form').then((m) => m.ContactForm), { ssr: false });

function useNearViewport<T extends HTMLElement>(rootMargin = '300px') {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near, rootMargin]);

  return { ref, near };
}

export function LazyWaitlistForm() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-[88px]">
      {near ? <WaitlistForm /> : <div className="min-h-[88px]" aria-hidden="true" />}
    </div>
  );
}

export function LazyContactForm() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="min-h-[26rem] sm:min-h-[24rem]">
      {near ? <ContactForm /> : <div className="min-h-[26rem] sm:min-h-[24rem]" aria-hidden="true" />}
    </div>
  );
}
