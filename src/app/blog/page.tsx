import type { Metadata } from 'next'
import Link from 'next/link'
import styles from './blog.module.css'
import { getAllPosts } from '@/lib/blogPosts'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { BookOpen, Clock, Calendar, ArrowRight } from 'lucide-react'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.readmeter.online'

export const metadata: Metadata = {
  title: 'Meter Reading, Electricity Bills & Energy Guides',
  description:
    'Learn how to read electricity meters, compare readings with your bill, estimate appliance usage and split electricity costs with tenants.',
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'Electricity Bill Saving & Tariff Guides Blog | Read Meter',
    description:
      'Expert advice, mathematical billing formulas, and energy-saving guides for Pakistani households and landlords.',
    url: `${siteUrl}/blog`,
    siteName: 'Read Meter',
    type: 'website',
  },
}

export const revalidate = 60 // Revalidate cache every 60 seconds

export default async function BlogIndexPage() {
  const posts = await getAllPosts()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Read Meter Guides',
    url: `${siteUrl}/blog`,
    description: 'Practical guides to meter reading, electricity bills and energy use.',
    hasPart: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
    })),
  }

  return (
    <div className={styles.pageContainer}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <Navbar maxWidth="1100px" />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <BookOpen size={16} />
          UTILITY GUIDES
        </div>
        <h1 className={styles.heroTitle}>
          Meter Reading &amp; <span>Electricity Guides</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Read your meter, compare your electricity bill, and estimate how much energy your appliances use.
        </p>
      </section>

      {/* Blog Cards Grid */}
      <main className={styles.blogGrid}>
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
            <div>
              <div className={styles.cardMeta}>
                <span className={styles.categoryTag}>{post.category}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} /> {post.readTime}
                </span>
              </div>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>
            </div>
            <div className={styles.cardFooter}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#94a3b8' }}>
                <Calendar size={14} /> {post.publishedAt}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                Read Article <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </main>

      {/* Footer */}
      <Footer maxWidth="1100px" />
    </div>
  )
}
