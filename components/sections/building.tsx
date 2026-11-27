import Link from 'next/link';
import { Container } from '@/components/layout/container';
import { MobileBackground } from '@/components/ui/mobile-background';
import { Button } from '@/components/ui/button';
import { UnifiedCard, getStatusBadge } from '@/components/ui/project-card';
import { projects } from '@/content/projects';

const featured = projects.filter((p) => p.featured).slice(0, 5);

export function Building() {
    return (
        <section id="building" className="py-28 max-sm:pt-8 max-sm:pb-8 sm:pt-20 sm:pb-12 px-6 relative">
            <div className="absolute inset-0 bg-neutral-950 -z-30 sm:bg-transparent" />
            <MobileBackground src="/images/descent-projects.webp" effects="none" />
            <div
                className="absolute left-0 right-0 -top-20 -bottom-20 sm:hidden -z-10"
                style={{ background: 'radial-gradient(closest-side, rgba(7,6,11,0.6) 0%, transparent 100%)' }}
                aria-hidden="true"
            />

            <Container>
                <div className="reveal-scroll mb-10 max-sm:mb-6">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">Projects</h2>
                </div>

                <div className="hidden sm:grid grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
                    {featured.map((project) => {
                        const badge = getStatusBadge(project.status);
                        return (
                            <div key={project.id} data-project-id={project.id} className="reveal-scroll">
                                {project.route ? (
                                    <Link href={project.route} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl">
                                        <UnifiedCard project={project} badge={badge} navigable />
                                    </Link>
                                ) : project.links?.external ? (
                                    <a href={project.links.external} target="_blank" rel="noopener noreferrer" className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl">
                                        <UnifiedCard project={project} badge={badge} navigable />
                                    </a>
                                ) : (
                                    <div className="h-full" role="article">
                                        <UnifiedCard project={project} badge={badge} navigable={false} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="reveal-scroll hidden sm:block">
                    <div className="rounded-2xl border border-dashed border-neutral-800 p-4 relative">
                        <div className="flex items-center justify-center gap-3">
                            <h3 className="text-base font-medium text-neutral-200">More coming</h3>
                            <p className="text-neutral-300 text-sm">Some things need more time.</p>
                        </div>
                    </div>
                </div>

                <div className="reveal-scroll hidden sm:flex justify-center mt-8">
                    <Link href="/projects">
                        <Button size="lg" variant="secondary" className="bg-transparent border border-accent-purple text-accent-purple font-semibold rounded-lg hover:bg-accent-purple hover:text-white hover:shadow-[0_0_32px_rgba(168,85,247,0.7)]">
                            View all projects
                        </Button>
                    </Link>
                </div>

                <div className="sm:hidden flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory -mx-6 px-6 py-4 scrollbar-hide">
                    {featured.map((project) => {
                        const badge = getStatusBadge(project.status);
                        return (
                            <div key={project.id} data-project-id={project.id} className="reveal-scroll w-[82%] shrink-0 snap-center">
                                {project.route ? (
                                    <Link href={project.route} className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl">
                                        <UnifiedCard project={project} badge={badge} navigable mobile />
                                    </Link>
                                ) : project.links?.external ? (
                                    <a href={project.links.external} target="_blank" rel="noopener noreferrer" className="group block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl">
                                        <UnifiedCard project={project} badge={badge} navigable mobile />
                                    </a>
                                ) : (
                                    <div className="h-full" role="article">
                                        <UnifiedCard project={project} badge={badge} navigable={false} mobile />
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    <div className="reveal-scroll w-[82%] shrink-0 snap-center">
                        <div className="rounded-2xl border border-dashed border-neutral-800 p-7 relative">
                            <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(closest-side, rgba(7,6,11,0.65) 0%, transparent 100%)' }} aria-hidden="true" />
                            <h3 className="text-lg font-medium text-neutral-200 mb-2 relative z-10 max-sm:text-neutral-200 max-sm:text-readable">More coming</h3>
                            <p className="text-neutral-300 text-base leading-relaxed max-sm:text-neutral-200 max-sm:text-readable relative z-10">Some things need more time.</p>
                        </div>
                    </div>
                </div>

                <div className="reveal-scroll sm:hidden mt-6">
                    <Link href="/projects" className="flex justify-center">
                        <Button size="lg" variant="secondary" className="bg-transparent border border-accent-purple text-accent-purple font-semibold rounded-lg hover:bg-accent-purple hover:text-white hover:shadow-[0_0_32px_rgba(168,85,247,0.7)] max-sm:bg-accent-purple max-sm:text-white max-sm:border-transparent max-sm:shadow-[0_0_24px_rgba(168,85,247,0.5)] shimmer">
                            View all projects
                        </Button>
                    </Link>
                </div>
            </Container>
        </section>
    );
}
