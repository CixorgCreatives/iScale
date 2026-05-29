'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    title: 'AI Product Photography',
    benefit: 'Unlimited angles, zero retouching delays, no text mistakes',
    metric: '10× faster output',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
    color: 'bg-[#f5efe8]',
  },
  {
    title: 'AI Model Photography',
    benefit: 'No contracts. Custom models built for your exact customer.',
    metric: 'Zero casting costs',
    image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&q=80',
    color: 'bg-[#edf0ed]',
  },
  {
    title: 'Branded Videos',
    benefit: 'Raw footage, no usage limitations, branded to your aesthetic.',
    metric: '48 hr turnaround',
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&q=80',
    color: 'bg-[#ede8f5]',
  },
  {
    title: 'Video Ads',
    benefit: 'Rapid creative testing at scale — more hooks, more data.',
    metric: '+312% ROAS',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&q=80',
    color: 'bg-[#f5e8ea]',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
} as const

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
} as const

export function ServiceCards() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="px-6 md:px-16 max-w-[1400px] mx-auto pb-24 md:pb-36">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="section-label mb-3">What We Build</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground">
            Content that converts.
          </h2>
        </div>
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {services.map((service) => (
          <motion.div
            key={service.title}
            variants={cardVariants}
            className={`group rounded-2xl overflow-hidden flex flex-col ${service.color} dark:bg-muted`}
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden img-hover">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 gap-2">
              <h3 className="font-serif text-xl text-foreground leading-tight">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {service.benefit}
              </p>
              <div className="mt-4 pt-4 border-t border-border/40">
                <span className="text-sm font-medium text-foreground">{service.metric}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
