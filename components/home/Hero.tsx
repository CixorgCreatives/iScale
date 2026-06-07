'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const teamMembers = [
  {
    name: 'Anshuman Dash',
    role: 'Creative Director',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80',
  },
  {
    name: 'Ayush Kumar',
    role: 'Technical Lead',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
  },
  {
    name: 'Kaushik Kumar',
    role: 'Marketing Lead',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
} as const

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
} as const

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <section ref={ref} className="min-h-screen pt-28 pb-0 px-6 md:px-16 max-w-[1400px] mx-auto">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Team avatars */}
        <motion.div variants={itemVariants} className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {teamMembers.map((member, i) => (
              <div
                key={member.name}
                className="relative w-10 h-10 rounded-full border-2 border-background overflow-hidden"
                style={{ zIndex: teamMembers.length - i }}
                title={member.name}
              >
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {teamMembers.map((m) => m.name.split(' ')[0]).join(', ')} — the Cixorg Ads team
          </p>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-5xl md:text-7xl lg:text-[6vw] xl:text-[5.5rem] leading-[1.02] tracking-tight text-foreground max-w-4xl"
        >
          AI Content and Performance Marketing for Brands.
        </motion.h1>

        {/* Sub-line + CTA */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
        >
          <p className="text-base md:text-lg text-muted-foreground max-w-sm leading-relaxed">
            Designing the future of branding, today.
          </p>
          <Link
            href="/contactus"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group"
          >
            Contact Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Hero image — full width below headline block */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 -mx-6 md:-mx-16 relative overflow-hidden"
        style={{ height: 'clamp(360px, 55vw, 700px)' }}
      >
        <motion.div className="absolute inset-0" style={{ y: imageY }}>
          <Image
            src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=1600&q=85"
            alt="Beauty brand editorial shoot — AI generated content"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
        </motion.div>

        {/* Floating stat */}
        <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 bg-background/90 backdrop-blur-sm rounded-2xl px-5 py-4 border border-border/50">
          <p className="text-xs text-muted-foreground section-label mb-1">Avg. ROAS lift</p>
          <p className="font-serif text-3xl font-light text-foreground">+312%</p>
        </div>
      </motion.div>
    </section>
  )
}
