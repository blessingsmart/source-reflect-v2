import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Small, restrained entrance animation. Respects prefers-reduced-motion via MotionConfig. */
export default function Reveal({
    children,
    delay = 0,
    className = '',
    as = 'div',
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
    as?: 'div' | 'section' | 'article' | 'li';
}) {
    const Component = motion[as];
    return (
        <Component
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay, ease: 'easeOut' }}
            className={className}
        >
            {children}
        </Component>
    );
}
