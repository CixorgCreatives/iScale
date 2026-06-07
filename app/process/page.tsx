import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Process',
  description:
    'How Cixorg Ads builds AI content and performance marketing systems for DTC beauty brands — from audit to scale.',
}

const steps = [
  {
    number: '01',
    title: 'Brand Audit',
    duration: 'Week 1',
    description:
      'We start with a rigorous 45-minute audit call and a full review of your existing ad account, creative library, and funnel performance. We\'re looking for the real bottleneck — is it content quality, content volume, targeting, creative strategy, or something structural? Most brands expect one answer and find another.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&q=80',
  },
  {
    number: '02',
    title: 'Visual Language Development',
    duration: 'Week 1–2',
    description:
      'Before we produce a single image, we define the visual language that will anchor your AI content. This means reference-gathering, ICP modeling, brand aesthetic calibration, and approval of 3–5 sample outputs. This phase determines everything that comes after it. We don\'t rush it.',
    image: 'https://images.unsplash.com/photo-1590156562745-5ed5b5e04ce7?w=800&q=80',
  },
  {
    number: '03',
    title: 'Content Production',
    duration: 'Week 2–3',
    description:
      'With the visual language approved, we run full-scale AI content production. Product photography, model photography, video, and ad creative are produced in parallel — with 48-hour turnaround on standard requests. Everything is tagged and organized in a shared asset library with usage rights documentation.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
  },
  {
    number: '04',
    title: 'Campaign Architecture',
    duration: 'Week 3–4',
    description:
      'For performance management clients, we build the full campaign architecture in Meta and TikTok: audience segments, campaign objectives, bid strategies, and creative rotation logic. We write the hypotheses for every test before launch — so we know in advance what a winning result looks like.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
  },
  {
    number: '05',
    title: 'Test & Learn',
    duration: 'Ongoing — Month 1–2',
    description:
      'Every creative hypothesis gets a structured test at a controlled spend level, with a clear decision rule. We review results weekly, kill what\'s not working, and iterate on what is. This is the compound phase — the data you gather here shapes every creative decision for the next 12 months.',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
  },
  {
    number: '06',
    title: 'Scale',
    duration: 'Ongoing — Month 3+',
    description:
      'Once we have winning creative formats and a proven account structure, we scale budget systematically. We increase spend only when the unit economics hold, and we maintain creative freshness with a continuous AI content program. This is where the compounding begins — and where most agencies stop paying attention.',
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80',
  },
]

export default function ProcessPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <p className="section-label mb-4">How We Work</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl mb-8">
            A process built for beauty.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Cixorg Ads runs a 6-step process that takes you from audit to scale in 90 days. Every phase
            is designed to generate data that makes the next phase smarter.
          </p>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 py-16 border-t border-border ${
                i % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={`flex flex-col justify-center ${i % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="flex items-start gap-6 mb-6">
                  <span className="font-serif text-6xl text-muted-foreground/30 leading-none select-none">
                    {step.number}
                  </span>
                  <div>
                    <p className="section-label mb-2">{step.duration}</p>
                    <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">
                      {step.title}
                    </h2>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              <div className={`relative rounded-2xl overflow-hidden img-hover ${i % 2 === 1 ? 'lg:col-start-2' : ''}`} style={{ minHeight: 340 }}>
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          ))}
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mt-8 border-t border-border pt-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground max-w-lg">
              Ready to start the process?
            </h2>
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group"
            >
              Book Your Audit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
