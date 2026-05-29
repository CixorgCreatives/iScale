import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { services } from '../page'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <div className="px-6 md:px-16 max-w-[1400px] mx-auto mb-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>
        </div>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-16">
          <p className="section-label mb-4">{service.kicker}</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground leading-tight max-w-3xl mb-8">
            {service.title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {service.description}
          </p>
        </section>

        <div className="relative w-full mb-20" style={{ height: 500 }}>
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>

        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="section-label mb-6">What&rsquo;s Included</p>
            <ul className="space-y-4">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-4 text-sm text-foreground">
                  <Check className="w-4 h-4 mt-0.5 text-accent flex-none" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-muted rounded-2xl p-8 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="section-label mb-3">Starting At</p>
              <p className="font-serif text-5xl text-foreground">{service.from}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Pricing is scoped to your brand&rsquo;s specific needs. Book a free 45-minute audit
                and we&rsquo;ll tell you exactly what we&rsquo;d recommend before you commit.
              </p>
              <Link
                href="/contactus"
                className="inline-flex items-center gap-2 px-7 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors group w-full justify-center"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
