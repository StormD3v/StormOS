'use client';

import { calculateScrollProgress } from '@/hooks/use-scroll-progress';
import { useEffect, useRef } from 'react';

export function ScrollProgress() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionQuery.matches) {
            bar.style.width = '100%';
            bar.style.backgroundColor = 'var(--color-neutral-600, #52525b)';
            return;
        }

        let rafId: number | null = null;
        const update = () => {
            rafId = null;
            const progress = calculateScrollProgress(
                window.scrollY,
                document.documentElement.scrollHeight,
                window.innerHeight
            );
            bar.style.width = `${progress * 100}%`;
        };
        const onScroll = () => {
            if (rafId === null) rafId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div
            ref={barRef}
            aria-hidden="true"
            className="fixed top-0 left-0 h-[2px] bg-neutral-600 z-[9999]"
            style={{ width: '0%' }}
        />
    );
}
