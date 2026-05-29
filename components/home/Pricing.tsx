'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

const pricingItems = [
  {
    name: 'AI Product Photography',
    description: '30 studio-quality product images per month, unlimited revisions',
    from: '$3,000/mo',
  },
  {
    name: 'AI Model Photography',
    description: 'Custom AI model trained on your brand ICP, 20 lifestyle images/mo',
    from: '$4,000/mo',
  },
  {
    name: 'Branded Video Content',
    description: '4 branded short-form videos per month, raw footage included',
    from: '$4,500/mo',
  },
  {
    name: 'Video Ad Creative',
    description: '8 performance ad creatives per month, hook-first format, A/B ready',
    from: '$5,000/mo',
  },
  {
    name: 'Performance Marketing',
    description: 'Full paid social management (Meta + TikTok), weekly reporting',
    from: '$5,000/mo',
  },
  {
    name: 'Full-Stack Growth',
    description: 'AI content + performance marketing + consulting, bespoke to your brand',
    from: 'Custom',
  },
]

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Label */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            Pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-6"
          >
            Clear pricing for scalable growth.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-muted-foreground leading-relaxed mb-8"
          >
            No retainers that bury deliverables in fine print. No surprise invoices. Pick what you
            need, scale when you&rsquo;re ready.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group"
            >
              Get a Custom Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Pricing list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-2 space-y-0 divide-y divide-border border-y border-border"
        >
          {pricingItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
              className="flex items-start justify-between gap-8 py-6 group"
            >
              <div className="flex items-start gap-4 flex-1">
                <Check className="w-4 h-4 mt-0.5 text-accent flex-none" />
                <div>
                  <p className="font-medium text-foreground text-sm mb-1">{item.name}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-foreground whitespace-nowrap flex-none">
                {item.from}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
