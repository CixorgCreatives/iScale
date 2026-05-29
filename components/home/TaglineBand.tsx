'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function TaglineBand() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="section-label mb-6"
      >
        photorealistic, always
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight text-foreground max-w-5xl"
      >
        We&rsquo;re setting the standard for AI content and marketing in beauty.
      </motion.h2>
    </section>
  )
}
