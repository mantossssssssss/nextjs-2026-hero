'use client';

import { useScroll, useSpring } from 'framer-motion';

/**
 * Custom hook to track scroll progress for a container or window.
 * Returns smooth progress value (0 to 1).
 */
export function useScrollProgress(containerRef?: React.RefObject<HTMLElement>) {
    const { scrollYProgress } = useScroll({
        target: containerRef || undefined,
        offset: ['start start', 'end end'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return smoothProgress;
}
