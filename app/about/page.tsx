import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet the Cixorg Ads team — the people building AI-powered content and performance marketing for DTC beauty brands.',
}

const team = [
  {
    name: 'Aria Chen',
    role: 'Co-founder & Creative Director',
    bio: 'Aria spent 8 years directing creative at beauty brands including Glossier and Drunk Elephant before founding Cixorg Ads. She leads the AI content studio and sets the visual direction for every client.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
  },
  {
    name: 'Marcus Reid',
    role: 'Co-founder & Performance Lead',
    bio: 'Marcus built and scaled paid social programs at agencies serving L\'Oréal and Estée Lauder. He brings a data-first approach to creative testing and media buying — and knows which metrics actually matter.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
  },
  {
    name: 'Zoe Park',
    role: 'Head of AI Content',
    bio: 'Zoe trained as a computational photographer and was an early researcher in generative image models for e-commerce. At Cixorg Ads, she leads the technical pipeline that makes photorealistic AI content possible at scale.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
  },
]

const values = [
  {
    title: 'Honest over flashy.',
    body: 'We quote realistic timelines and realistic results. We don\'t overpromise, and we tell you when something isn\'t working before you ask.',
  },
  {
    title: 'Creative as a system.',
    body: 'Beautiful content is a hypothesis. Data tells you if it\'s true. We design every creative with the testing loop in mind from day one.',
  },
  {
    title: 'Beauty-specific, always.',
    body: 'We only work with beauty and skincare brands. That focus means our benchmarks, models, and instincts are sharper than a generalist agency can match.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-0">
        {/* Hero */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <p className="section-label mb-4">About Cixorg Ads</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl mb-8">
            Built for beauty. Powered by AI.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Cixorg Ads was founded in 2023 by two brand builders and an AI researcher who saw the same
            problem everywhere: beauty brands burning budget on content that looked beautiful but
            performed terribly. We built Cixorg Ads to fix that — an agency where creative and
            performance are one system, not two departments.
          </p>
        </section>

        {/* Full-bleed image */}
        <div className="relative w-full overflow-hidden mb-24" style={{ height: 500 }}>
          <Image
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&q=80"
            alt="Cixorg Ads team at work"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/20" />
        </div>

        {/* Mission */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-24 border-t border-border pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="section-label mb-4">Our Mission</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
                Scale beautifully.
              </h2>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed self-end">
              We believe every beauty brand — not just the ones with eight-figure budgets — deserves
              access to world-class creative and performance infrastructure. AI makes that possible.
              Our job is to deploy it precisely, measure everything, and build systems that
              compound.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-24 border-t border-border pt-16">
          <p className="section-label mb-10">How We Work</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="space-y-3">
                <h3 className="font-serif text-2xl text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-24 border-t border-border pt-16">
          <p className="section-label mb-10">The Team</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div
                  className="relative rounded-2xl overflow-hidden mb-5 img-hover"
                  style={{ height: 380 }}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto pb-24 border-t border-border pt-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground max-w-lg">
              Ready to scale your beauty brand?
            </h2>
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group whitespace-nowrap"
            >
              Start a Conversation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
