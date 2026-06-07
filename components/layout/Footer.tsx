import Link from 'next/link'
import Image from 'next/image'


const sitemapLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/ourwork', label: 'Work' },
  { href: '/contactus', label: 'Contact' },
]

const companyLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/careers', label: 'Careers' },
  { href: '/process', label: 'Process' },
]

const otherLinks = [
  { href: '/services/ai-content', label: 'AI Content' },
  { href: '/services/performance-marketing', label: 'Performance Marketing' },
  { href: '/services/beauty-consulting', label: 'Beauty Consulting' },
]

const footerImages = [
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
  'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80',
  'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80',
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-24">
      {/* Parallax image grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 h-64 md:h-80">
        {footerImages.map((src, i) => (
          <div key={i} className="relative overflow-hidden img-hover">
            <Image
              src={src}
              alt=""
              fill
              className="object-cover opacity-60"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        ))}
      </div>

      {/* Tagline band */}
      <div className="border-b border-background/10 px-6 py-8 md:px-16">
        <p className="text-lg md:text-2xl font-serif font-light tracking-tight text-background/90 max-w-2xl">
          Your brand, rebuilt for the AI era.
        </p>
      </div>

      {/* Footer body */}
      <div className="px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <p className="font-serif text-2xl font-light text-background mb-4">Cixorg Ads</p>
          <p className="text-sm text-background/60 leading-relaxed max-w-xs">
            Cixorg Ads removes guesswork from beauty marketing — replacing scattered creatives with
            data-driven AI content and performance systems built to scale.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a
              href="https://instagram.com/cixorgads"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cixorg Ads on Instagram"
              className="text-background/60 hover:text-background transition-colors text-xs font-medium tracking-wide uppercase"
            >
              IG
            </a>
            <a
              href="https://linkedin.com/company/cixorg-ads"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cixorg Ads on LinkedIn"
              className="text-background/60 hover:text-background transition-colors text-xs font-medium tracking-wide uppercase"
            >
              LI
            </a>
          </div>
        </div>

        {/* Sitemap */}
        <div>
          <p className="text-xs tracking-widest uppercase text-background/40 mb-5">Sitemap</p>
          <ul className="space-y-3">
            {sitemapLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-background/70 hover:text-background transition-colors link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="text-xs tracking-widest uppercase text-background/40 mb-5">Company</p>
          <ul className="space-y-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-background/70 hover:text-background transition-colors link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Others */}
        <div>
          <p className="text-xs tracking-widest uppercase text-background/40 mb-5">Services</p>
          <ul className="space-y-3">
            {otherLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-background/70 hover:text-background transition-colors link-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10 px-6 md:px-16 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="text-xs text-background/40">
          © {new Date().getFullYear()} Cixorg Ads. All rights reserved.
        </p>
        <p className="text-xs text-background/40">cixorgstudios@gmail.com</p>
      </div>
    </footer>
  )
}
