import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/home/Hero'
import { Positioning } from '@/components/home/Positioning'
import { ServiceCards } from '@/components/home/ServiceCards'
import { ParallaxStrip } from '@/components/home/ParallaxStrip'
import { TaglineBand } from '@/components/home/TaglineBand'
import { WhyUs } from '@/components/home/WhyUs'
import { WorkCarousel } from '@/components/home/WorkCarousel'
import { ServicesDetail } from '@/components/home/ServicesDetail'
import { FAQ } from '@/components/home/FAQ'
import { Pricing } from '@/components/home/Pricing'
import { ContactForm } from '@/components/home/ContactForm'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Positioning />
        <ServiceCards />
        <ParallaxStrip />
        <TaglineBand />
        <WhyUs />
        <WorkCarousel />
        <ServicesDetail />
        <FAQ />
        <Pricing />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
