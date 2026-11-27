import type { ElementType } from 'react';
import { Mail, Github } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { SiDiscord } from 'react-icons/si';
import { Container } from '@/components/layout/container';
import { LazyContactForm } from '@/components/sections/lazy-forms';
import { CONTACT_EMAIL } from '@/lib/constants';
import { socialLinks } from '@/content/social-links';
import { MobileBackground } from '@/components/ui/mobile-background';

const CONTACT_SOCIALS = ['GitHub', 'X', 'Discord'];

const iconMap: Record<string, ElementType> = {
  github: Github,
  twitter: FaXTwitter,
  discord: SiDiscord,
};

const visibleSocials = CONTACT_SOCIALS
  .map((name) => socialLinks.find((l) => l.platform === name && l.showOnHomepage))
  .filter(Boolean) as typeof socialLinks;

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 sm:text-neutral-600 mb-3 max-sm:text-neutral-300 max-sm:text-readable">
        Elsewhere
      </p>
      <div className="flex items-center gap-2.5" role="list" aria-label="Social profiles">
        {visibleSocials.map((link) => {
          const Icon = iconMap[link.icon.toLowerCase()];
          if (!Icon) return null;
          const cls = 'p-2.5 rounded-xl bg-white/10 border border-white/15 text-neutral-100 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_0_16px_rgba(168,85,247,0.4)] transition-all duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950';
          if (link.url === null) {
            return (
              <span key={link.platform} role="listitem" aria-label={`Discord username: ${link.username ?? link.platform}`} className={`${cls} text-[#7983F5]`}>
                <Icon size={18} aria-hidden="true" />
              </span>
            );
          }
          return (
            <a key={link.platform} href={link.url} role="listitem" target="_blank" rel="noopener noreferrer" aria-label={`View ${link.platform} profile`} className={cls}>
              <Icon size={18} aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-neutral-950 -z-30" />
      <MobileBackground src="/images/wallpaper-contact.webp" effects="none" extend={false} />
      <div
        className="absolute left-0 right-0 -top-20 -bottom-20 sm:hidden -z-10"
        style={{ background: 'radial-gradient(closest-side, rgba(7,6,11,0.6) 0%, transparent 100%)' }}
        aria-hidden="true"
      />

      <Container>
        <div className="reveal-scroll max-w-2xl sm:max-w-4xl sm:mx-auto relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-100 mb-6 leading-tight sm:text-center">
            Open a channel
          </h2>
          <p className="text-lg text-neutral-400 mb-16 max-w-lg leading-relaxed text-pretty sm:text-neutral-400 max-sm:text-neutral-200 max-sm:text-readable sm:text-center sm:mx-auto">
            If something here is worth a conversation, start one.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16 sm:gap-8 sm:grid-cols-[60%_40%] sm:items-stretch">
            <LazyContactForm />

            <div className="flex flex-col gap-8 pt-1 relative">
              <div
                className="absolute inset-0 sm:hidden -z-10"
                style={{ background: 'radial-gradient(closest-side, rgba(7,6,11,0.65) 0%, transparent 100%)' }}
                aria-hidden="true"
              />

              <div className="hidden sm:flex flex-col justify-between gap-8 bg-neutral-900/60 border border-white/10 rounded-2xl p-6 h-full">
                <div className="relative z-10">
                  <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 sm:text-neutral-600 mb-3">Email</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} aria-label={`Send email to ${CONTACT_EMAIL}`} className="inline-flex items-center gap-2.5 text-neutral-400 hover:text-neutral-100 transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded-sm sm:text-neutral-400">
                    <Mail size={16} aria-hidden="true" />
                    <span className="text-sm">{CONTACT_EMAIL}</span>
                  </a>
                </div>
                <SocialLinks className="relative z-10 mt-8" />
              </div>

              <div className="sm:hidden relative z-10">
                <div className="relative z-10">
                  <p className="text-xs font-semibold tracking-widest uppercase text-neutral-600 sm:text-neutral-600 mb-3 max-sm:text-neutral-300 max-sm:text-readable">Email</p>
                  <a href={`mailto:${CONTACT_EMAIL}`} aria-label={`Send email to ${CONTACT_EMAIL}`} className="inline-flex items-center gap-2.5 text-neutral-400 hover:text-neutral-100 transition-colors duration-fast focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded-sm sm:text-neutral-400 max-sm:text-neutral-200 max-sm:text-readable">
                    <Mail size={16} aria-hidden="true" />
                    <span className="text-sm">{CONTACT_EMAIL}</span>
                  </a>
                </div>
                <SocialLinks className="relative z-10 mt-8 max-sm:hidden" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
