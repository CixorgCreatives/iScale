'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ArrowRight, CheckCircle } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  website: z.string().url('Enter a valid URL').or(z.literal('')).optional(),
  service: z.enum(['content', 'marketing', 'consulting']).optional().refine(
    (v) => v !== undefined,
    { message: 'Please select a service' }
  ),
  adSpend: z.enum(['10k-20k', '20k-50k', '50k+']).optional().refine(
    (v) => v !== undefined,
    { message: 'Please select a budget range' }
  ),
  message: z.string().min(10, 'Tell us a bit more'),
})

type FormData = {
  name: string
  email: string
  phone?: string
  website?: string
  service?: 'content' | 'marketing' | 'consulting'
  adSpend?: '10k-20k' | '20k-50k' | '50k+'
  message: string
}

export function ContactForm() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const service = watch('service')
  const adSpend = watch('adSpend')

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      ref={ref}
      className="px-6 md:px-16 max-w-[1400px] mx-auto py-24 md:py-36 border-t border-border"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* Headline */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-4"
          >
            Contact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-6xl text-foreground leading-tight mb-6"
          >
            Let&rsquo;s work together.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base text-muted-foreground leading-relaxed max-w-sm"
          >
            Tell us about your brand and what you&rsquo;re building. We respond within one business
            day — no sales calls, just a straight conversation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 space-y-3"
          >
            {[
              ['Email', 'cixorgstudios@gmail.com'],
              ['Instagram', '@cixorgads'],
              ['LinkedIn', 'linkedin.com/company/cixorg-ads'],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground w-20">{label}</span>
                <span className="text-foreground">{value}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full py-16 gap-4 text-center">
              <CheckCircle className="w-12 h-12 text-accent" />
              <h3 className="font-serif text-3xl text-foreground">Message received.</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                We&rsquo;ll review your submission and get back to you within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    {...register('name')}
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@brand.com"
                    {...register('email')}
                    className={errors.email ? 'border-destructive' : ''}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Phone + Website */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" {...register('phone')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Company Website</Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://yourbrand.com"
                    {...register('website')}
                    className={errors.website ? 'border-destructive' : ''}
                  />
                  {errors.website && (
                    <p className="text-xs text-destructive">{errors.website.message}</p>
                  )}
                </div>
              </div>

              {/* Service */}
              <div className="space-y-3">
                <Label>Service *</Label>
                <RadioGroup
                  onValueChange={(v) => setValue('service', v as FormData['service'])}
                  className="flex flex-wrap gap-3"
                >
                  {[
                    ['content', 'AI Content'],
                    ['marketing', 'Performance Marketing'],
                    ['consulting', 'Consulting'],
                  ].map(([value, label]) => (
                    <div key={value} className="flex items-center">
                      <RadioGroupItem value={value} id={`service-${value}`} className="sr-only" />
                      <Label
                        htmlFor={`service-${value}`}
                        className={`px-4 py-2 rounded-full border text-sm cursor-pointer transition-colors ${
                          service === value
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border hover:border-foreground/50'
                        }`}
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.service && (
                  <p className="text-xs text-destructive">{errors.service.message}</p>
                )}
              </div>

              {/* Ad Spend */}
              <div className="space-y-3">
                <Label>Monthly Ad Spend *</Label>
                <RadioGroup
                  onValueChange={(v) => setValue('adSpend', v as FormData['adSpend'])}
                  className="flex flex-wrap gap-3"
                >
                  {[
                    ['10k-20k', '$10k–$20k'],
                    ['20k-50k', '$20k–$50k'],
                    ['50k+', '$50k+'],
                  ].map(([value, label]) => (
                    <div key={value} className="flex items-center">
                      <RadioGroupItem value={value} id={`spend-${value}`} className="sr-only" />
                      <Label
                        htmlFor={`spend-${value}`}
                        className={`px-4 py-2 rounded-full border text-sm cursor-pointer transition-colors ${
                          adSpend === value
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-border hover:border-foreground/50'
                        }`}
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {errors.adSpend && (
                  <p className="text-xs text-destructive">{errors.adSpend.message}</p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your brand, your current challenges, and what you're hoping to achieve."
                  rows={5}
                  {...register('message')}
                  className={errors.message ? 'border-destructive' : ''}
                />
                {errors.message && (
                  <p className="text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-foreground/80 transition-colors disabled:opacity-50 group"
              >
                {loading ? 'Sending…' : 'Send Message'}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
