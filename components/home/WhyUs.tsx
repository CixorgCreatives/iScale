'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function WhyUs() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Text */}
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label"
          >
            Why Cixorg Ads
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-5xl leading-tight text-foreground"
          >
            Data-informed.
            <br />
            Creative-driven.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md"
          >
            Creative drives performance. Performance data drives creative. Most agencies separate
            the two. We don&rsquo;t. Cixorg Ads runs both loops in-house — so every piece of AI content
            is designed to test, learn, and compound.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
            >
              Learn About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl overflow-hidden img-hover"
          style={{ height: 480 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=80"
            alt="Cixorg Ads data-driven creative process"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-12"
      >
        {[
          { value: '3.2×', label: 'Avg. ROAS improvement' },
          { value: '48 hr', label: 'Average content turnaround' },
          { value: '200+', label: 'Beauty brands served' },
          { value: '10×', label: 'More content per dollar' },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-4xl md:text-5xl text-foreground mb-2">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
