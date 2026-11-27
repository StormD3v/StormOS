'use client';

import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
    src: string;
    poster?: string;
    className?: string;
}

export function LazyVideo({ src, poster, className }: LazyVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [active, setActive] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActive(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '0px', threshold: 0.25 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (!active || !video) return;

        video.src = src;
        video.load();
        video.play().catch(() => {});
    }, [active, src]);

    return (
        <video
            ref={videoRef}
            poster={poster}
            preload="none"
            muted
            loop
            playsInline
            className={className}
        />
    );
}
