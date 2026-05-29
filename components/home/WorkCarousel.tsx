'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const workItems = [
  {
    title: 'Lumière Skincare — Campaign',
    category: 'AI Product Photography',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
    metric: '+240% CTR',
  },
  {
    title: 'Bloom Beauty — Paid Social',
    category: 'Video Ads',
    image: 'https://images.unsplash.com/photo-1599733589046-833ea5c3a5b8?w=600&q=80',
    metric: '4.1× ROAS',
  },
  {
    title: 'Soleil Glow — Brand Film',
    category: 'Branded Video',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80',
    metric: '2M organic views',
  },
  {
    title: 'Éclat Labs — Model Series',
    category: 'AI Model Photography',
    image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&q=80',
    metric: '60% lower CPM',
  },
  {
    title: 'Velvet & Co — Performance',
    category: 'Performance Marketing',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80',
    metric: '$0 → $2M ARR',
  },
  {
    title: 'Petal Cosmetics — Content',
    category: 'AI Content Creation',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80',
    metric: '10× content output',
  },
]

export function WorkCarousel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 border-t border-border overflow-hidden"
    >
      <div className="px-6 md:px-16 max-w-[1400px] mx-auto mb-10 flex items-end justify-between">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-3"
          >
            Selected Work
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-5xl text-foreground"
          >
            Results that speak.
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            href="/ourwork"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
          >
            View All Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Horizontal scroll container */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide px-6 md:px-16 pb-4 snap-x snap-mandatory">
        {workItems.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex-none w-72 md:w-80 snap-start rounded-2xl overflow-hidden bg-card border border-border group cursor-pointer img-hover"
          >
            <div className="relative h-56 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="320px"
              />
            </div>
            <div className="p-5">
              <p className="section-label mb-2">{item.category}</p>
              <h3 className="font-serif text-lg text-foreground leading-snug mb-3">
                {item.title}
              </h3>
              <span className="text-sm font-medium text-accent">{item.metric}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-6 md:px-16 mt-8">
        <Link
          href="/ourwork"
          className="md:hidden inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
        >
          View All Work
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
