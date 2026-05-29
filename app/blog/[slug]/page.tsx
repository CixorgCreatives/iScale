import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { ArrowLeft } from 'lucide-react'
import { getAllPosts, getPostBySlug } from '@/lib/mdx'
import { MDXRemote } from 'next-mdx-remote/rsc'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.meta.title,
    description: post.meta.description,
    openGraph: { images: [post.meta.image] },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  return (
    <>
      <Nav />
      <main className="pt-32 pb-24">
        <div className="px-6 md:px-16 max-w-[1400px] mx-auto mb-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Articles
          </Link>
        </div>

        <article className="px-6 md:px-16 max-w-[860px] mx-auto">
          {/* Header */}
          <header className="mb-12">
            <div className="flex flex-wrap gap-2 mb-6">
              {post.meta.tags.map((tag) => (
                <span key={tag} className="text-xs section-label px-3 py-1 bg-muted rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-6">
              {post.meta.title}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              {post.meta.description}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-6">
              <span>{post.meta.author}</span>
              <span>·</span>
              <span>
                {new Date(post.meta.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span>·</span>
              <span>{post.meta.readingTime}</span>
            </div>
          </header>

          {/* Hero image */}
          <div className="relative rounded-2xl overflow-hidden mb-12" style={{ height: 440 }}>
            <Image
              src={post.meta.image}
              alt={post.meta.title}
              fill
              className="object-cover"
              sizes="860px"
              priority
            />
          </div>

          {/* Content */}
          <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-p:text-muted-foreground prose-p:leading-relaxed prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-foreground">
            <MDXRemote source={post.content} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
