import type { Metadata } from 'next'
import { fraunces, geistSans, geistMono } from '@/lib/fonts'
import { ThemeProvider } from '@/components/ThemeProvider'
import { SmoothScroll } from '@/components/SmoothScroll'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://cixorgads.com'),
  title: {
    default: 'Cixorg Ads — AI Content & Performance Marketing for Beauty Brands',
    template: '%s | Cixorg Ads',
  },
  description:
    'Cixorg Ads is an AI performance marketing agency that creates hyper-realistic AI content for DTC beauty brands. AI product photography, model photography, branded video, and paid social — all built to scale.',
  keywords: [
    'AI content',
    'performance marketing',
    'beauty brands',
    'AI product photography',
    'DTC marketing',
    'AI model photography',
  ],
  openGraph: {
    title: 'Cixorg Ads — AI Content & Performance Marketing for Beauty Brands',
    description:
      'Hyper-realistic AI content and paid social performance marketing for DTC beauty brands.',
    url: 'https://cixorgads.com',
    siteName: 'Cixorg Ads',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cixorg Ads — AI Content & Performance Marketing for Beauty Brands',
    description:
      'Hyper-realistic AI content and paid social performance marketing for DTC beauty brands.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  )
}
