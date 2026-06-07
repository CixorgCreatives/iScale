'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const faqs = [
  {
    q: 'Who is Cixorg Ads best suited for?',
    a: "Cixorg Ads is built for DTC beauty and skincare brands doing at least $10k/month in ad spend who are ready to scale. We work best with founders who understand that creative is the primary lever in paid social — and want a partner who can both build the content and prove it works. If you're pre-revenue or just testing the market, our consulting tier is a better starting point.",
  },
  {
    q: 'How does your pricing work?',
    a: "We offer three tiers: Content-only (AI photography and video production), Performance-only (paid social management), and Full-Stack (both, with strategy included). Pricing starts at $3,000/mo for content and $5,000/mo for performance management. Full-stack engagements are custom-scoped. There are no hidden setup fees, and we don't take a percentage of ad spend.",
  },
  {
    q: 'What makes Cixorg Ads different?',
    a: "Most agencies either make content or run ads — rarely both, and almost never with AI. Cixorg Ads treats AI-generated content as a performance tool, not a cost-cutting trick. Every visual we produce is designed with paid social placements in mind, tested systematically, and iterated based on real data. We close the loop between creative and performance in a way most agencies simply can't.",
  },
  {
    q: 'How do we know which services we actually need?',
    a: "We start every engagement with a 45-minute audit call. We review your current ad account, creative library, and funnel performance — and give you a straight diagnosis. Sometimes you need more creative output. Sometimes you need better targeting. Sometimes both. We'll tell you honestly what the gap is before you commit to anything.",
  },
  {
    q: 'What results can we realistically expect?',
    a: "Clients typically see ROAS improvements of 2–4× within the first 90 days when combining AI content with our performance management. Content clients see 48-hour turnarounds, unlimited revisions, and creative volume that would cost 5–10× more from a traditional studio. We share benchmarks from similar brands during onboarding so expectations are grounded in data, not promises.",
  },
  {
    q: 'How quickly can we get started?',
    a: "For content-only engagements, we can deliver your first AI product photography set within 5 business days of onboarding. For performance management, we build the account structure in week one and launch campaigns by day 10. Full-stack engagements take 2–3 weeks to properly scope and set up. We don't rush the strategy phase — but we move fast once the plan is set.",
  },
]

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Label column */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-6"
          >
            Got questions?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              href="/contactus"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group"
            >
              Ask us directly
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Accordion column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-2"
        >
          <Accordion className="space-y-1">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-border last:border-b-0"
              >
                <AccordionTrigger className="py-5 font-serif text-lg text-left text-foreground hover:no-underline hover:text-foreground/80">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
