import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { caseStudies } from '../page'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)
  if (!study) return {}
  return {
    title: study.brand,
    description: study.headline,
  }
}

const studyDetails: Record<
  string,
  {
    challenge: string
    approach: string
    results: string
    images: string[]
  }
> = {
  'lumiere-skincare': {
    challenge:
      'Lumière was spending $40k/month on traditional studio photography and video production, with 3-week turnaround times that made iterative testing nearly impossible. Their paid social creative was stale, CTRs were declining quarter over quarter, and they had no systematic way to test new concepts without blowing the budget.',
    approach:
      'We audited their top-performing historic creatives and identified the core visual language that resonated with their customer. We rebuilt that language in AI, producing 30 new product photography variants and 8 video ad concepts in the first two weeks. Each was designed with a specific hypothesis — different hooks, backgrounds, lighting moods — and rolled out in a structured A/B framework.',
    results:
      'Within 90 days, Lumière\'s best AI-generated creative outperformed every legacy studio asset. Content costs dropped 80%. ROAS improved from 1.8× to 5.9×. The faster iteration cycle meant we could respond to trending moments in 48 hours instead of 3 weeks — a competitive edge that\'s now baked into their content calendar.',
    images: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=80',
    ],
  },
  'bloom-beauty': {
    challenge:
      'Bloom had strong brand equity but their paid social creative was stuck in the same 4 formats — unboxing, before/after, testimonial, and product close-up. Click-through rates were declining and frequency was driving CPMs up. They needed creative variety at scale, fast.',
    approach:
      'We produced 24 AI video ad variants across 6 distinct creative formats — narrative-led, hook-first, ASMR-style, comparison, UGC-style simulation, and brand film. Each was tested at $500 spend with a clear decision rule. Winning formats got scaled, losers got cut within the first 7 days.',
    results:
      '3 of the 24 variants became top performers. The AI-generated ASMR-style video drove the highest completion rate Bloom had ever recorded. Blended ROAS moved from 2.2× to 4.1× in 60 days. Total CPM dropped 40% as the creative refresh reset audience fatigue.',
    images: [
      'https://images.unsplash.com/photo-1599733589046-833ea5c3a5b8?w=800&q=80',
      'https://images.unsplash.com/photo-1590156562745-5ed5b5e04ce7?w=800&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
    ],
  },
  'soleil-glow': {
    challenge:
      'Soleil was launching a new SPF serum into a crowded market and had a $50k marketing budget. A traditional video production would have consumed half of it. They needed a brand film that felt premium and drove awareness — without sacrificing paid social budget.',
    approach:
      'We produced a 60-second AI brand film for $8,000 — 85% less than the equivalent live production. The visual language leaned into editorial beauty film aesthetics: golden hour light, slow motion, textural close-ups of skin. We cut 6 variants — two :60s for organic, four :15s for paid — and launched on Instagram, TikTok, and YouTube simultaneously.',
    results:
      'The organic :60 hit 2M views in 72 hours after a re-share from a major beauty editor. The :15 paid variants drove 14,000 new Instagram followers in launch week and $340,000 in first-month revenue — against a $42,000 total launch spend (all channels included).',
    images: [
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80',
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80',
    ],
  },
  'eclat-labs': {
    challenge:
      'Éclat is a luxury skincare brand with strict visual standards. Traditional model casting and shoots cost $15–25k per day and required 6-week lead times. They needed lifestyle model photography that reflected their diverse, aspirational customer — without the logistics or cost of traditional production.',
    approach:
      'We trained a custom AI model system using Éclat\'s brand guidelines, previous shoot references, and their defined customer ICP profiles. In week one, we delivered 40 lifestyle images across 6 model profiles — different ages, skin tones, and aesthetic contexts. Éclat\'s creative team approved 35 of the 40 on first review.',
    results:
      'Éclat eliminated casting costs entirely for their evergreen content program. Campaign CPM dropped 60% as fresher, more diverse model imagery improved relevance scores. Approval cycles went from 6 weeks to 3 days. They now run a continuous content program that would have been cost-prohibitive before Cixorg Ads.',
    images: [
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=800&q=80',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    ],
  },
  'velvet-co': {
    challenge:
      'Velvet & Co launched with a great product and no marketing infrastructure. The founders had never run paid social, had a $20k/month budget, and needed to build a content engine and a performance system simultaneously — in a competitive DTC beauty market.',
    approach:
      'We built everything from scratch in 30 days: brand identity for paid social, AI product photography, an initial creative library of 24 assets, and a full Meta/TikTok account structure. Month one was seeding data. Months 2–4 were systematic creative testing. Months 5–14 were scaling what worked.',
    results:
      'Velvet hit $2M ARR in 14 months. Their blended ROAS never dipped below 3× after the first 60 days. The AI content pipeline meant they shipped new creatives every week, keeping CPMs low and conversion rates high. They\'ve since raised a seed round and expanded into Sephora.',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80',
    ],
  },
  'petal-cosmetics': {
    challenge:
      'Petal was producing 8 content pieces per month — the limit of what their internal team could manage with traditional tools and a part-time photographer. They had 40+ SKUs that needed regular content refreshes, and their social feed was inconsistent and slow to update.',
    approach:
      'We onboarded Petal\'s full product catalog into our AI photography system in week one, creating a standardized visual language for each product category. We then built a monthly content calendar system that automatically queues AI image and video production, review cycles, and publishing — with Petal\'s team reviewing and approving rather than producing.',
    results:
      'Petal went from 8 to 80 content pieces per month without adding headcount. Their social engagement rate increased 240% as posting frequency normalized. Studio spend dropped to zero. Their paid social team now has a constant stream of fresh creative to test — the content bottleneck that was limiting their growth is gone.',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80',
      'https://images.unsplash.com/photo-1590156562745-5ed5b5e04ce7?w=800&q=80',
    ],
  },
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)
  const detail = studyDetails[slug]

  if (!study || !detail) notFound()

  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        {/* Back */}
        <div className="px-6 md:px-16 max-w-[1400px] mx-auto mb-12">
          <Link
            href="/ourwork"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Work
          </Link>
        </div>

        {/* Hero */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-16">
          <p className="section-label mb-4">{study.category}</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground leading-tight max-w-3xl mb-8">
            {study.brand}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {study.headline}
          </p>
        </section>

        {/* Hero image */}
        <div className="relative w-full mb-20" style={{ height: 500 }}>
          <Image
            src={detail.images[0]}
            alt={study.brand}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        {/* Metrics */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-border py-12">
            {study.metrics.map((m) => (
              <div key={m} className="text-center">
                <p className="font-serif text-5xl text-foreground mb-2">{m}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge / Approach / Results */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            { label: 'The Challenge', body: detail.challenge },
            { label: 'Our Approach', body: detail.approach },
            { label: 'The Results', body: detail.results },
          ].map((section) => (
            <div key={section.label}>
              <p className="section-label mb-4">{section.label}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}
        </section>

        {/* Image gallery */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {detail.images.slice(1).map((src, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden img-hover"
                style={{ height: 360 }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto border-t border-border pt-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground max-w-lg">
              Want results like these?
            </h2>
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group"
            >
              Let&rsquo;s Talk
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
