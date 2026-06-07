import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowRight } from 'lucide-react'
import { getAllPosts } from '@/lib/mdx'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on AI content, performance marketing, and growth strategy for DTC beauty brands — from the Cixorg Ads team.',
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <section className="px-6 md:px-16 max-w-[1400px] mx-auto mb-20">
          <p className="section-label mb-4">Insights</p>
          <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-tight max-w-3xl">
            Ideas worth reading.
          </h1>
        </section>

        {posts.length === 0 ? (
          <div className="px-6 md:px-16 max-w-[1400px] mx-auto">
            <p className="text-muted-foreground">No posts yet.</p>
          </div>
        ) : (
          <section className="px-6 md:px-16 max-w-[1400px] mx-auto">
            {/* Featured post */}
            <Link
              href={`/blog/${posts[0].slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 border border-border rounded-2xl overflow-hidden mb-8 bg-card"
            >
              <div className="relative overflow-hidden img-hover" style={{ minHeight: 360 }}>
                <Image
                  src={posts[0].image}
                  alt={posts[0].title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex flex-wrap gap-2 mb-4">
                  {posts[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs section-label px-3 py-1 bg-muted rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-tight mb-4">
                  {posts[0].title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {posts[0].description}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{posts[0].author}</span>
                  <span>{posts[0].readingTime}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground link-underline group/link">
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>

            {/* Remaining posts */}
            {posts.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.slice(1).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group rounded-2xl overflow-hidden border border-border bg-card"
                  >
                    <div className="relative overflow-hidden img-hover" style={{ height: 240 }}>
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs section-label">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-serif text-xl text-foreground leading-tight mb-3">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {post.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>{post.readingTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
