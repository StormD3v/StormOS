'use client';

import { useEffect, useRef, KeyboardEvent } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type MenuLink = { name: string; href: string; active: boolean };

export function MobileMenu({ links, onClose }: { links: MenuLink[]; onClose: (refocus?: boolean) => void }) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    menuRef.current?.querySelector<HTMLElement>('a')?.focus();
  }, []);

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      onClose(true);
      return;
    }
    if (e.key !== 'Tab') return;
    const focusable = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button, [tabindex="0"]');
    if (!focusable || focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      role="menu"
      className="menu-enter md:hidden bg-neutral-950 border-t border-neutral-800/60"
      onKeyDown={handleKeyDown}
    >
      <div className="px-6 py-5 space-y-1">
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            role="menuitem"
            onClick={() => onClose(false)}
            aria-current={link.active ? 'page' : undefined}
            className={cn(
              'block px-3 py-2.5 rounded-lg text-sm font-medium',
              'transition-colors duration-fast',
              'hover:text-neutral-100 hover:bg-neutral-900',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400',
              'focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
              link.active
                ? 'text-neutral-100 bg-neutral-900/60 border-l-2 border-neutral-500'
                : 'text-neutral-500'
            )}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
