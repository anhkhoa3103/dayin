import { motion } from 'framer-motion';
import useReducedMotion from '@/hooks/useReducedMotion';

/**
 * Fade-up once when entering the viewport. Static when reduced motion is preferred.
 */
export default function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.div;

  // Reduced motion: render a plain element, no fade and no delay.
  if (reduced) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      {...rest}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </Tag>
  );
}
