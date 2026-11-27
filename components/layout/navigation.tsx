'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/hooks/use-active-section';

const navLinks = [
  { name: 'Core', href: '/#building', sectionId: 'building' },
  { name: 'Projects', href: '/projects', sectionId: undefined },
  { name: 'Identity', href: '/about', sectionId: undefined },
  { name: 'Contact', href: '/contact', sectionId: undefined },
];

const MobileMenu = dynamic(() => import('./mobile-menu').then((m) => m.MobileMenu), { ssr: false });

function isActive(link: (typeof navLinks)[number], pathname: string, activeSection: string | null): boolean {
  if (pathname === '/' && link.sectionId) {
    return activeSection === link.sectionId;
  }
  if (link.href.startsWith('/#')) return pathname === '/';
  return pathname === link.href;
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(['hero', 'building', 'contact']);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const menuLinks = navLinks.map((link) => ({
    ...link,
    active: isActive(link, pathname, activeSection),
  }));

  const closeMenu = (refocus = false) => {
    setIsOpen(false);
    if (refocus) menuButtonRef.current?.focus();
  };

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 w-full z-sticky bg-neutral-950 sm:bg-neutral-950/80 sm:backdrop-blur-md border-b border-neutral-800/60"
    >
      <div className="mx-auto px-6 sm:px-8 lg:px-10 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            aria-label="StormD3v — home"
            className="text-lg font-bold text-neutral-100 tracking-tight hover:text-neutral-100 transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-sm"
          >
            StormD3v
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {menuLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-fast',
                  'hover:text-neutral-100',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400',
                  'focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-sm',
                  'pb-0.5',
                  link.active
                    ? 'text-neutral-100 border-b border-neutral-500'
                    : 'text-neutral-500'
                )}
                aria-current={link.active ? 'page' : undefined}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen((v) => !v)}
            className="md:hidden p-2 rounded-md text-neutral-400 hover:text-neutral-100 transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {isOpen && <MobileMenu links={menuLinks} onClose={closeMenu} />}
    </nav>
  );
}
