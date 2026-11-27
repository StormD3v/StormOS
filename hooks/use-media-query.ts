'use client';

import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string): boolean {
    return useSyncExternalStore(
        (onStoreChange) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', onStoreChange);
            return () => media.removeEventListener('change', onStoreChange);
        },
        () => window.matchMedia(query).matches,
        () => false
    );
}

export function useIsDesktop(): boolean {
    return useMediaQuery('(min-width: 640px)');
}

export function useIsMobile(): boolean {
    return useMediaQuery('(max-width: 639px)');
}
