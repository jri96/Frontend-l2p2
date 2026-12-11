import { motion, useReducedMotion } from 'motion/react'

/*
 * Laat een blok rustig in beeld schuiven zodra je ernaartoe scrollt.
 * Gebruikt de library "Motion" (https://motion.dev).
 * Gebruikers die in hun systeem "minder beweging" hebben aangezet,
 * krijgen geen animatie.
 *
 * Gebruik:
 *   <AnimatedSection delay={0.1}> ... </AnimatedSection>
 */
function AnimatedSection({ children, delay = 0, className, as = 'div' }) {
  const minderBeweging = useReducedMotion()
  const Element = motion[as]

  if (minderBeweging) {
    return <Element className={className}>{children}</Element>
  }

  return (
    <Element
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </Element>
  )
}

export default AnimatedSection
