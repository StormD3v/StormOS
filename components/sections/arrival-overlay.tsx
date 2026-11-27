'use client';

import { useEffect, useMemo, useState, useRef, type CSSProperties } from 'react';
import { getLetterDelay } from '@/components/ui/letter-glow-sweep';
import { useIsMobile, useMediaQuery } from '@/hooks/use-media-query';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    opacity: number;
    driftX: number;
    driftY: number;
    duration: number;
}

function generateParticles(count: number): Particle[] {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 2 + Math.random() * 2,
        opacity: 0.08 + Math.random() * 0.22,
        driftX: (Math.random() - 0.5) * 28,
        driftY: -(4 + Math.random() * 14),
        duration: 9 + Math.random() * 8,
    }));
}

const LETTERS = 'StormD3v'.split('');

export function ArrivalOverlay() {
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const isMobile = useIsMobile();
    const lightweight = reducedMotion || isMobile;
    const [phase, setPhase] = useState<'visible' | 'exiting' | 'gone'>('visible');
    const overlayRef = useRef<HTMLDivElement>(null);

    const particles = useMemo(
        () => (lightweight ? [] : generateParticles(22)),
        [lightweight]
    );

    useEffect(() => {
        const lockScroll = () => {
            document.documentElement.style.overflow = 'hidden';
            document.body.style.overflow = 'hidden';
        };
        const releaseScroll = () => {
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
        };
        const handleTouchMove = (e: TouchEvent) => e.preventDefault();
        const handleWheel = (e: WheelEvent) => e.preventDefault();

        lockScroll();
        const currentOverlay = overlayRef.current;
        if (currentOverlay) {
            currentOverlay.addEventListener('touchmove', handleTouchMove, { passive: false });
            currentOverlay.addEventListener('wheel', handleWheel, { passive: false } as AddEventListenerOptions);
        }
        const safetyTimeout = setTimeout(releaseScroll, 10000);

        return () => {
            releaseScroll();
            if (currentOverlay) {
                currentOverlay.removeEventListener('touchmove', handleTouchMove);
                currentOverlay.removeEventListener('wheel', handleWheel);
            }
            clearTimeout(safetyTimeout);
        };
    }, []);

    useEffect(() => {
        if (phase === 'gone') {
            document.documentElement.style.overflow = '';
            document.body.style.overflow = '';
            window.scrollTo(0, 0);
        }
    }, [phase]);

    useEffect(() => {
        if (reducedMotion) {
            const t = setTimeout(() => setPhase('exiting'), 50);
            return () => clearTimeout(t);
        }
        const t = setTimeout(() => setPhase('exiting'), lightweight ? 700 : 3100);
        return () => clearTimeout(t);
    }, [reducedMotion, lightweight]);

    useEffect(() => {
        if (phase !== 'exiting') return;
        const t = setTimeout(() => setPhase('gone'), lightweight ? 350 : 600);
        return () => clearTimeout(t);
    }, [phase, lightweight]);

    if (phase === 'gone') return null;

    return (
        <div
            ref={overlayRef}
            aria-hidden="true"
            className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden"
            style={{
                backgroundColor: '#0a0a0a',
                height: '100dvh',
                opacity: phase === 'exiting' ? 0 : 1,
                transition: `opacity ${lightweight ? 0.3 : 0.55}s ease-out`,
            }}
            onTransitionEnd={(e) => {
                if (phase === 'exiting' && e.propertyName === 'opacity') setPhase('gone');
            }}
        >
            {!lightweight && (
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse 55% 45% at 42% 52%, rgba(191,90,242,0.11) 0%, transparent 70%)',
                        animation: 'overlay-fade-in 0.8s ease-in-out both',
                    }}
                />
            )}

            {particles.map((p) => (
                <div
                    key={p.id}
                    data-particle="true"
                    aria-hidden="true"
                    className="absolute rounded-full bg-neutral-500 pointer-events-none"
                    style={{
                        left: `${p.x}vw`,
                        top: `${p.y}vh`,
                        width: p.size,
                        height: p.size,
                        opacity: p.opacity,
                        animation: `overlay-drift ${p.duration}s ease-in-out infinite alternate`,
                        '--dx': `${p.driftX}px`,
                        '--dy': `${p.driftY}px`,
                    } as CSSProperties}
                />
            ))}

            <div
                className="relative z-10 text-center select-none px-6"
                style={{ animation: `overlay-fade-in ${lightweight ? 0.15 : 0.6}s ease-out ${lightweight ? 0 : 0.8}s both` }}
            >
                <div className="mb-5" aria-label="StormD3v">
                    <div className="text-[5rem] sm:text-[6.5rem] md:text-[8rem] font-bold leading-none tracking-tight">
                        {LETTERS.map((letter, i) => (
                            <span
                                key={i}
                                data-pulse-letter="true"
                                className={!lightweight ? 'overlay-letter' : undefined}
                                style={{
                                    color: '#a3a3a3',
                                    ...(lightweight
                                        ? {}
                                        : {
                                            animationDelay: `${getLetterDelay(i)}s`,
                                            animationDuration: '0.55s',
                                            animationTimingFunction: 'ease-in-out',
                                            animationIterationCount: 'infinite',
                                        }),
                                }}
                            >
                                {letter}
                            </span>
                        ))}
                    </div>
                </div>

                <p
                    className="text-[0.875rem] sm:text-[0.9375rem] tracking-[0.25em] uppercase"
                    style={{
                        color: '#E9D5FF',
                        animation: `overlay-fade-in ${lightweight ? 0.15 : 0.3}s ease-out ${lightweight ? 0.05 : 1.95}s both`,
                    }}
                >
                    StormD3v welcomes you.
                </p>
            </div>
        </div>
    );
}
