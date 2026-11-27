import { Container } from '@/components/layout/container';
import { LazyWaitlistForm } from '@/components/sections/lazy-forms';
import { MobileBackground } from '@/components/ui/mobile-background';
import { LazyVideo } from '@/components/ui/lazy-video';
import { WorldForgeCta } from '@/components/sections/worldforge-cta';

export function WorldForge() {
  return (
    <section
      id="worldforge"
      className="relative py-36 max-sm:pt-8 max-sm:pb-0 sm:pt-16 sm:pb-24 px-6"
      aria-labelledby="worldforge-heading"
    >
      <div className="absolute inset-0 bg-neutral-950 -z-30" />
      <MobileBackground src="/images/hollow-world.webp" effects="embers" />
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/12 via-accent-purple/3 to-transparent -z-20" />
      <div
        className="absolute left-0 right-0 -top-20 -bottom-20 sm:hidden -z-10"
        style={{ background: 'radial-gradient(closest-side, rgba(7,6,11,0.65) 0%, transparent 100%)' }}
        aria-hidden="true"
      />
      <div className="hidden sm:block absolute -top-32 -left-32 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-3xl -z-10" aria-hidden="true" />

      <Container>
        <p className="reveal-scroll text-xs font-semibold tracking-widest uppercase text-accent-purple/60 max-sm:text-accent-purple max-sm:text-lg max-sm:font-extrabold max-sm:mb-6 sm:text-accent-purple sm:text-2xl sm:font-extrabold text-center mb-8">
          Flagship
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-start">
          <div className="max-w-2xl">
            <h2 id="worldforge-heading" className="reveal-scroll text-5xl md:text-6xl font-bold text-accent-purple mb-10 leading-tight">
              WorldForge
            </h2>

            <div className="reveal-scroll space-y-7 max-sm:space-y-4 mb-14">
              <p className="text-xl md:text-2xl text-neutral-300 leading-relaxed text-pretty sm:text-neutral-300 max-sm:text-xl max-sm:text-neutral-200 max-sm:text-readable">
                WorldForge is a living world, built around permanence.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed text-pretty sm:text-neutral-400 max-sm:text-base max-sm:text-neutral-300 max-sm:text-readable">
                Every decision you make becomes part of its history, and every person who
                enters leaves a legacy that outlasts them. Civilizations rise, collapse, and
                leave traces that future people inherit. Nothing is erased. Nothing resets.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed text-pretty sm:text-neutral-400 max-sm:text-base max-sm:text-neutral-300 max-sm:text-readable">
                Identity here is not what you claim. It is what you do, over time,
                in a world that remembers.
              </p>
              <p className="text-base text-neutral-500 leading-relaxed sm:text-neutral-500 max-sm:text-base max-sm:text-neutral-300 max-sm:text-readable">
                Some worlds deserve to last. WorldForge is being built to be one of them.
              </p>
            </div>

            <div className="reveal-scroll sm:hidden mb-10">
              <LazyVideo
                src="/worldforge-demo-mobile.mp4?v=5"
                poster="/images/worldforge-demo-mobile-poster.webp"
                className="mx-auto w-[70%] max-w-[280px] rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(191,90,242,0.15)]"
              />
            </div>

            <div className="reveal-scroll mb-12">
              <WorldForgeCta />
            </div>

            <div id="worldforge-waitlist" className="reveal-scroll">
              <LazyWaitlistForm />
            </div>
          </div>

          <div className="reveal-scroll hidden sm:block self-center">
            <LazyVideo
              src="/worldforge-demo.mp4?v=5"
              poster="/images/worldforge-demo-poster.webp"
              className="w-full rounded-2xl border border-white/10 object-cover shadow-[0_0_40px_rgba(191,90,242,0.15)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
