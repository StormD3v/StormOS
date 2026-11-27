import { createElement, type CSSProperties, type ReactNode } from 'react';

// Drop-in replacement for the framer-motion tags used by content reveals.
// Renders plain elements and lets CSS (.reveal-scroll) handle motion.
export const motion: any = new Proxy(
  {},
  {
    get: (_target, tag: string) => {
      const Tag = tag as keyof HTMLElementTagNameMap;
      return function MotionComponent(props: Record<string, unknown> & { children?: ReactNode; className?: string; style?: CSSProperties }) {
        const {
          initial,
          animate,
          exit,
          whileInView,
          whileHover,
          whileTap,
          whileFocus,
          whileDrag,
          viewport,
          transition,
          variants,
          custom,
          layout,
          layoutId,
          className,
          style,
          children,
          ...rest
        } = props;
        void initial; void animate; void exit; void whileInView; void whileHover;
        void whileTap; void whileFocus; void whileDrag; void viewport; void transition;
        void variants; void custom; void layout; void layoutId;
        return createElement(
          Tag,
          {
            ...rest,
            className: ['reveal-scroll', className].filter(Boolean).join(' '),
            style,
          },
          children
        );
      };
    },
  }
);
