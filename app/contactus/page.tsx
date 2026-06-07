import type { Metadata } from 'next'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ContactForm } from '@/components/home/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with the Cixorg Ads team — AI content and performance marketing for DTC beauty brands.',
}

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-20">
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
