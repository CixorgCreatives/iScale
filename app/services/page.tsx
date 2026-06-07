import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight, Check } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI content creation, performance marketing, and beauty consulting services from Cixorg Ads.',
}

export const services = [
  {
    slug: 'performance-marketing',
    kicker: 'STRATEGY → TESTING → SCALE',
    title: 'Performance Marketing',
    description:
      'Full paid social management on Meta and TikTok — built around your beauty brand\'s acquisition funnel. We handle media buying, audience architecture, creative rotation, and weekly performance reporting. Every campaign is designed to test and learn, not just spend.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&q=80',
    features: [
      'Meta (Facebook + Instagram) and TikTok management',
      'Full-funnel campaign architecture (TOF, MOF, BOF)',
      'Weekly creative performance reporting',
      'Audience research and ICP profiling',
      'A/B testing framework for every campaign',
      'Budget pacing and bid strategy management',
    ],
    from: '$5,000/mo',
  },
  {
    slug: 'ai-content',
    kicker: 'PRODUCE → PUBLISH → ITERATE',
    title: 'AI Content Creation',
    description:
      'Studio-quality AI product photography, model photography, and branded video — produced in 48 hours, not 3 weeks. No usage fees, unlimited revisions, and a visual language trained on your brand. Built for high-volume creative testing at a fraction of traditional production cost.',
    image: 'https://images.unsplash.com/photo-1590156562745-5ed5b5e04ce7?w=900&q=80',
    features: [
      'AI product photography (30 images/mo)',
      'Custom AI model photography (diverse ICP representation)',
      'Branded short-form video (4 videos/mo)',
      'Performance ad creative (8 ads/mo)',
      'Brand visual language development',
      'Unlimited revisions, no usage fees',
    ],
    from: '$3,000/mo',
  },
  {
    slug: 'beauty-consulting',
    kicker: 'AUDIT → POSITION → GROW',
    title: 'Beauty Brand Consulting',
    description:
      'Strategic advisory for beauty founders who are at an inflection point — raising a round, expanding to retail, repositioning for a new market, or simply figuring out why growth has stalled. We bring the brand and performance lens together to give you a clear, honest diagnosis and a prioritized action plan.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80',
    features: [
      'Brand and creative audit',
      'Performance marketing diagnostic',
      'Competitive landscape analysis',
      'DTC to retail strategy',
      'Fundraise preparation (deck, KPIs, story)',
      'Founder 1:1 advisory sessions',
    ],
    from: 'Custom',
  },
]

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <p className="section-label mb-4">What We Do</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl">
            Everything your beauty brand needs to grow.
          </h1>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto space-y-6">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={`rounded-2xl overflow-hidden border border-border grid grid-cols-1 lg:grid-cols-2 ${
                i % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden img-hover ${
                  i % 2 === 1 ? 'lg:col-start-2' : ''
                }`}
                style={{ minHeight: 400 }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className={`p-8 md:p-12 flex flex-col justify-center ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <p className="section-label mb-3">{service.kicker}</p>
                <h2 className="font-serif text-4xl text-foreground mb-4 leading-tight">
                  {service.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 mt-0.5 text-accent flex-none" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    Starting at{' '}
                    <span className="text-foreground font-medium">{service.from}</span>
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mt-20 border-t border-border pt-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground max-w-lg">
              Not sure where to start?
            </h2>
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group"
            >
              Book a Free Audit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
