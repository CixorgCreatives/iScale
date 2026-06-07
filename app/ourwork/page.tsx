import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Case studies from Cixorg Ads — AI content and performance marketing results for DTC beauty brands.',
}

export const caseStudies = [
  {
    slug: 'lumiere-skincare',
    brand: 'Lumière Skincare',
    category: 'AI Product Photography + Performance',
    headline: 'How Lumière cut content costs by 80% and tripled ROAS in 90 days.',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
    metrics: ['+312% ROAS', '80% lower CPM', '10× content output'],
  },
  {
    slug: 'bloom-beauty',
    brand: 'Bloom Beauty',
    category: 'Video Ads',
    headline: 'AI-generated video ads that outperformed Bloom\'s entire legacy creative library.',
    image: 'https://images.unsplash.com/photo-1599733589046-833ea5c3a5b8?w=800&q=80',
    metrics: ['4.1× ROAS', '2M organic views', '$0.04 CPM'],
  },
  {
    slug: 'soleil-glow',
    brand: 'Soleil Glow',
    category: 'Branded Video',
    headline: 'A product launch film that went viral before the product was even stocked.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80',
    metrics: ['2M views in 72hrs', '14k new IG followers', '$340k launch revenue'],
  },
  {
    slug: 'eclat-labs',
    brand: 'Éclat Labs',
    category: 'AI Model Photography',
    headline: 'Custom AI model photography that matched Éclat\'s premium positioning — without casting fees.',
    image: 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80',
    metrics: ['60% lower CPM', 'Zero casting costs', '3× faster approval cycles'],
  },
  {
    slug: 'velvet-co',
    brand: 'Velvet & Co',
    category: 'Full-Stack Growth',
    headline: 'From $0 to $2M ARR in 14 months — built entirely on AI content and performance marketing.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
    metrics: ['$2M ARR in 14mo', '5.2× blended ROAS', '200% MoM growth'],
  },
  {
    slug: 'petal-cosmetics',
    brand: 'Petal Cosmetics',
    category: 'AI Content Creation',
    headline: 'Petal went from 8 content pieces a month to 80 — with a smaller team and a bigger brand.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
    metrics: ['10× content volume', '48hr turnaround', '$0 studio spend'],
  },
]

export default function OurWorkPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-16">
          <p className="section-label mb-4">Selected Work</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl">
            Results that speak.
          </h1>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study, i) => (
              <Link
                key={study.slug}
                href={`/ourwork/${study.slug}`}
                className={`group rounded-2xl overflow-hidden border border-border bg-card ${
                  i === 0 ? 'md:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden img-hover ${
                    i === 0 ? 'h-80 md:h-[500px]' : 'h-64 md:h-72'
                  }`}
                >
                  <Image
                    src={study.image}
                    alt={study.brand}
                    fill
                    className="object-cover"
                    sizes={i === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="section-label text-background/60 mb-2">{study.category}</p>
                    <h2
                      className={`font-serif text-background leading-tight ${
                        i === 0 ? 'text-2xl md:text-3xl' : 'text-xl'
                      }`}
                    >
                      {study.brand}
                    </h2>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {study.headline}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-4">
                    {study.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-xs font-medium text-accent bg-champagne-light dark:bg-muted px-3 py-1 rounded-full"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:gap-3 transition-all">
                    View Case Study
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
