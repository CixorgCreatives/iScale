'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export function Positioning() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-2xl md:text-4xl lg:text-5xl leading-snug text-foreground max-w-4xl"
      >
        Cixorg Ads is an AI Content and performance marketing agency that creates hyper-realistic AI content for
        DTC brands, from product posters and AI Custom Ads to paid social, all at a fraction of
        traditional costs.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={inView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 h-px bg-border origin-left"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-8 flex flex-wrap gap-10 text-sm text-muted-foreground"
      >
        {['San Francisco, CA', 'DTC Beauty & Skincare', 'Founded 2023'].map((item) => (
          <span key={item} className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-accent inline-block" />
            {item}
          </span>
        ))}
      </motion.div>
    </section>
  )
}
