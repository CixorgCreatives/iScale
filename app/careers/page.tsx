import type { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the Cixorg Ads team — we\'re building the future of AI content and performance marketing for beauty brands.',
}

const openRoles = [
  {
    title: 'Senior Paid Social Manager',
    type: 'Full-time',
    location: 'Remote (US)',
    department: 'Performance',
    description:
      'Own paid social strategy and execution for a portfolio of 4–6 DTC beauty brands. You\'re comfortable in Meta Ads Manager and TikTok Ads at $50k+/mo spend, have strong analytical instincts, and can write a creative brief that actually improves performance.',
  },
  {
    title: 'AI Content Producer',
    type: 'Full-time',
    location: 'Remote (US)',
    department: 'Creative',
    description:
      'Produce AI product photography, model photography, and branded video for beauty brand clients. You understand generative image pipelines, have a strong editorial eye, and can translate a brand brief into photorealistic outputs in 48 hours. Experience with Midjourney, Runway, or similar tools required.',
  },
  {
    title: 'Brand Strategist',
    type: 'Full-time',
    location: 'Remote (US)',
    department: 'Strategy',
    description:
      'Lead brand and performance audits for new Cixorg Ads clients, develop creative strategies grounded in data, and own the client relationship through onboarding and into the scale phase. You\'ve worked in beauty or have a deep passion for the space.',
  },
  {
    title: 'Growth Marketing Analyst',
    type: 'Full-time',
    location: 'Remote (US)',
    department: 'Performance',
    description:
      'Build the reporting infrastructure and analytical frameworks that drive creative and budget decisions across our client portfolio. Strong SQL, Looker/Tableau, and comfort with paid media data. You ask "why" before you ask "what."',
  },
  {
    title: 'Creative Strategist (Contract)',
    type: 'Contract',
    location: 'Remote',
    department: 'Creative',
    description:
      'Support creative strategy for client campaigns — writing hooks, concepting ad formats, and analyzing creative performance data. Ideal for someone currently in UGC, copywriting, or creative strategy who wants exposure to the AI-native content world.',
  },
]

export default function CareersPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <p className="section-label mb-4">Join Us</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl mb-8">
            Build the future of beauty marketing.
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
            Cixorg Ads is a small, fully remote team. We work with some of the fastest-growing DTC
            beauty brands in the country. If you care about craft, data, and building things that
            actually compound — we want to hear from you.
          </p>
        </section>

        {/* Why Cixorg Ads */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20 border-t border-border pt-16">
          <p className="section-label mb-10">Why Cixorg Ads</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Work on the frontier.',
                body: 'AI content and performance marketing are moving fast. At Cixorg Ads, you\'ll be building with tools that didn\'t exist 18 months ago and developing expertise that almost no one in the industry has yet.',
              },
              {
                title: 'Small team, real ownership.',
                body: 'We\'re a team of 8. Every person here owns a meaningful piece of the business. There\'s no bureaucracy, no approval chains, and no one waiting to greenlight your ideas.',
              },
              {
                title: 'Beauty is the niche.',
                body: 'We only work in beauty and skincare. That focus means our benchmarks, instincts, and network are sharper than any generalist agency. If you love the space, you\'ll feel at home here.',
              },
            ].map((v) => (
              <div key={v.title} className="space-y-3">
                <h3 className="font-serif text-2xl text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open roles */}
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto border-t border-border pt-16">
          <p className="section-label mb-10">Open Roles</p>
          <div className="space-y-0 divide-y divide-border border-y border-border">
            {openRoles.map((role) => (
              <div
                key={role.title}
                className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
              >
                <div>
                  <h3 className="font-serif text-xl text-foreground mb-2">{role.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs section-label px-3 py-1 bg-muted rounded-full">
                      {role.department}
                    </span>
                    <span className="text-xs section-label px-3 py-1 bg-muted rounded-full">
                      {role.type}
                    </span>
                    <span className="text-xs section-label px-3 py-1 bg-muted rounded-full">
                      {role.location}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed md:col-span-1">
                  {role.description}
                </p>
                <div className="flex md:justify-end">
                  <a
                    href={`mailto:careers@iscale.io?subject=Application: ${role.title}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mt-16">
          <p className="text-sm text-muted-foreground">
            Don&rsquo;t see a fit? We&rsquo;re always interested in exceptional people.{' '}
            <a
              href="mailto:careers@iscale.io"
              className="text-foreground underline underline-offset-4"
            >
              Send us a note anyway.
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
