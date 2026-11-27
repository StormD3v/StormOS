import Link from 'next/link';
import { UnifiedCard, getStatusBadge } from '@/components/ui/project-card';
import { projects } from '@/content/projects';

export function ProjectsGrid() {
    if (projects.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-neutral-400 text-lg">Projects coming soon</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {projects.map((project) => {
                const badge = getStatusBadge(project.status);
                const card = (
                    <UnifiedCard project={project} badge={badge} navigable={Boolean(project.route || project.links?.external)} compact />
                );

                return (
                    <div key={project.id} className="reveal-scroll h-full">
                        {project.route ? (
                            <Link
                                href={project.route}
                                prefetch={false}
                                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl"
                            >
                                {card}
                            </Link>
                        ) : project.links?.external ? (
                            <a
                                href={project.links.external}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-2xl"
                            >
                                {card}
                            </a>
                        ) : (
                            <div className="h-full">{card}</div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
