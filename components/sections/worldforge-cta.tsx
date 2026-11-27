'use client';

import { Button } from '@/components/ui/button';

export function WorldForgeCta() {
    function handleJoinClick() {
        const target = document.getElementById('worldforge-waitlist');
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
            target.querySelector<HTMLInputElement>('input[type="email"]')?.focus({ preventScroll: true });
        }, 400);
    }

    return (
        <Button
            size="lg"
            variant="primary"
            onClick={handleJoinClick}
            className="bg-accent-purple hover:bg-accent-purple-dark focus:ring-accent-purple"
        >
            Join the First Crossing
        </Button>
    );
}
