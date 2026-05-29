'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const services = [
  {
    kicker: 'STRATEGY → TESTING → SCALE',
    title: 'Performance Marketing',
    description:
      'Paid social, paid search, and creative strategy built around your beauty brand\'s full funnel. We test rapidly and scale what works — no wasted budget.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
    href: '/services/performance-marketing',
  },
  {
    kicker: 'PRODUCE → PUBLISH → ITERATE',
    title: 'AI Content Creation',
    description:
      'Studio-quality AI product shots, model photography, and branded video — delivered in 48 hours. Unlimited revisions, no usage fees, built for performance.',
    image: 'https://images.unsplash.com/photo-1590156562745-5ed5b5e04ce7?w=800&q=80',
    href: '/services/ai-content',
  },
  {
    kicker: 'AUDIT → POSITION → GROW',
    title: 'Beauty Brand Consulting',
    description:
      'From brand positioning to retail strategy, we help beauty founders make the pivotal decisions that determine whether a brand breaks through or plateaus.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
    href: '/services/beauty-consulting',
  },
]

export function ServicesDetail() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <div className="mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="section-label mb-3"
        >
          Services
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl md:text-5xl text-foreground"
        >
          Everything your beauty brand needs.
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="group rounded-2xl overflow-hidden border border-border bg-card flex flex-col"
          >
            {/* Image */}
            <div className="relative overflow-hidden img-hover" style={{ height: 260 }}>
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Content */}
            <div className="p-7 flex flex-col flex-1 gap-3">
              <p className="section-label">{service.kicker}</p>
              <h3 className="font-serif text-2xl text-foreground leading-tight">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {service.description}
              </p>
              <Link
                href={service.href}
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group/link"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
