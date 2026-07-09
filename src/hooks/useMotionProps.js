import { useReducedMotion } from 'framer-motion';

/**
 * Returns animation props that respect the user's reduced-motion preference.
 * @param {object} animateProps - Framer Motion animate/initial/transition props when motion is enabled
 * @returns {object} Motion props (empty when reduced motion is preferred)
 */
export function useMotionProps(animateProps = {}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      initial: false,
      animate: animateProps.animate ?? {},
      transition: { duration: 0 },
    };
  }

  return {
    initial: animateProps.initial ?? { opacity: 0, y: 24 },
    whileInView: animateProps.whileInView ?? { opacity: 1, y: 0 },
    viewport: animateProps.viewport ?? { once: true, margin: '-80px' },
    transition: animateProps.transition ?? { duration: 0.5, ease: 'easeOut' },
  };
}
