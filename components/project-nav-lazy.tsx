'use client';

import dynamic from 'next/dynamic';
import { useMediaQuery } from '@/hooks/use-media-query';

const SidePanel = dynamic(() => import('./ProjectSidePanel').then((m) => m.ProjectSidePanel), { ssr: false });
const Drawer = dynamic(() => import('./ProjectDrawer').then((m) => m.ProjectDrawer), { ssr: false });

interface NavSection {
  id: string;
  label: string;
}

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface Props {
  sections: NavSection[];
  links?: NavLink[];
  currentSlug?: string;
}

export function LazyProjectSidePanel(props: Props) {
  const desktop = useMediaQuery('(min-width: 1024px)');
  return desktop ? <SidePanel {...props} /> : null;
}

export function LazyProjectDrawer(props: Props) {
  const mobile = useMediaQuery('(max-width: 1023px)');
  return mobile ? <Drawer {...props} /> : null;
}
