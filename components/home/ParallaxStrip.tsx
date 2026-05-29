'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=700&q=80',
    alt: 'Beauty product flat lay',
    speed: 0.1,
  },
  {
    src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700&q=80',
    alt: 'Skincare routine editorial',
    speed: -0.15,
  },
  {
    src: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700&q=80',
    alt: 'Beauty model close-up',
    speed: 0.2,
  },
  {
    src: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=700&q=80',
    alt: 'Luxury skincare product',
    speed: -0.1,
  },
]

function ParallaxImage({
  src,
  alt,
  speed,
}: {
  src: string
  alt: string
  speed: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}px`, `${speed * 100}px`])

  return (
    <div ref={ref} className="relative overflow-hidden img-hover" style={{ height: 480 }}>
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </motion.div>
    </div>
  )
}

export function ParallaxStrip() {
  return (
    <section className="py-12 overflow-hidden" aria-label="Editorial image gallery">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-3 md:px-6">
        {images.map((img) => (
          <ParallaxImage key={img.src} {...img} />
        ))}
      </div>
    </section>
  )
}
