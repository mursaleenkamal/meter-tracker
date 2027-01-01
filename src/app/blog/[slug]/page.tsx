import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import styles from '../blog.module.css'
import { getAllPosts, getPostBySlug, isSupabaseOnlyGuide } from '@/lib/blogPosts'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Clock, Calendar, User, Camera, Calculator } from 'lucide-react'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.readmeter.online'

interface PageProps {
  params: Promise<{ slug: string }>
}

export const revalidate = 60 // ISR revalidation

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.filter((post) => !isSupabaseOnlyGuide(post.slug)).map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Article Not Found',
      robots: { index: false },
    }
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: 'Read Meter',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: ['/og-image.png'],
    },
  }
}

function renderInline(text: string): React.ReactNode[] {
  const pattern = /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|`([^`\n]+)`/g
  const parts: React.ReactNode[] = []
  let offset = 0

  for (const match of text.matchAll(pattern)) {
    const index = match.index
    const [raw, label, href, bold, code] = match
    parts.push(text.slice(offset, index))
    if (href && /^(?:https?:\/\/[^/\s\\]|\/(?![/\\]))/.test(href)) {
      parts.push(<a key={index} href={href}>{renderInline(label)}</a>)
    } else if (bold) {
      parts.push(<strong key={index}>{renderInline(bold)}</strong>)
    } else if (code) {
      parts.push(<code key={index}>{code}</code>)
    } else {
      parts.push(raw)
    }
    offset = index + raw.length
  }
  parts.push(text.slice(offset))
  return parts
}

function renderContent(content: string) {
  const lines = content.trim().split('\n')
  const elements: React.ReactNode[] = []
  let inTable = false
  let tableRows: string[][] = []
  let tableHeaders: string[] = []
  let listItems: string[] = []
  let listType: 'ul' | 'ol' = 'ul'

  const flushList = (key: number) => {
    if (!listItems.length) return
    const List = listType
    elements.push(
      <List key={`list-${key}`}>
        {listItems.map((item, index) => <li key={index}>{renderInline(item)}</li>)}
      </List>
    )
    listItems = []
  }

  const flushTable = (key: number) => {
    if (tableRows.length > 0 || tableHeaders.length > 0) {
      elements.push(
        <div key={`table-${key}`} style={{ overflowX: 'auto', margin: '1.5rem 0' }}>
          <table>
            {tableHeaders.length > 0 && (
              <thead>
                <tr>
                  {tableHeaders.map((th, i) => (
                    <th key={i} scope="col">{renderInline(th)}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {tableRows.map((row, rIndex) => (
                <tr key={rIndex}>
                  {row.map((cell, cIndex) => (
                    <td key={cIndex}>
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      tableRows = []
      tableHeaders = []
      inTable = false
    }
  }

  lines.forEach((line, index) => {
    const trimmed = line.trim()
    const listItem = /^(?:(\d+)\.|[-*])\s+(.+)$/.exec(trimmed)
    if (!listItem) flushList(index)

    // Table parsing
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim())

      if (cells.every((c) => c.includes('---'))) {
        // Separator line, ignore
        return
      }

      if (!inTable) {
        inTable = true
        tableHeaders = cells
      } else {
        tableRows.push(cells)
      }
      return
    } else if (inTable) {
      flushTable(index)
    }

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h2 key={index}>{renderInline(trimmed.slice(3))}</h2>
      )
    } else if (trimmed.startsWith('### ')) {
      elements.push(
        <h3 key={index}>{renderInline(trimmed.slice(4))}</h3>
      )
    } else if (trimmed.startsWith('> ')) {
      elements.push(
        <blockquote key={index}>{renderInline(trimmed.slice(2))}</blockquote>
      )
    } else if (listItem) {
      const type = listItem[1] ? 'ol' : 'ul'
      if (listType !== type) flushList(index)
      listType = type
      listItems.push(listItem[2])
    } else if (trimmed === '---') {
      elements.push(
        <hr key={index} style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '2rem 0' }} />
      )
    } else if (trimmed.length > 0) {
      elements.push(
        <p key={index}>{renderInline(trimmed)}</p>
      )
    }
  })

  flushList(lines.length)
  if (inTable) {
    flushTable(lines.length)
  }

  return elements
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Read Meter',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.ico`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
  }
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: siteUrl + '/blog' },
      { '@type': 'ListItem', position: 3, name: post.title },
    ],
  }
  const tariffGuide = post.category === 'Tariff Guides'
    || /tariff|protected-slab|peak-hours|net-metering/.test(post.slug)
  const scannerGuide = post.scannerGuide
    || post.slug === 'how-to-read-analog-dial-digital-electric-meters-kwh-guide'

  return (
    <div className={styles.pageContainer}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, '\\u003c') }}
      />

      <Navbar maxWidth="1100px" />

      {/* Article Container */}
      <article className={styles.articleWrapper}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blog">Blog</Link>
        </nav>

        <header className={styles.articleHeader}>
          <span className={styles.categoryTag}>{post.category}</span>
          <h1 className={styles.articleTitle}>{post.title}</h1>
          <p style={{ fontSize: '1.15rem', color: '#94a3b8', lineHeight: 1.6 }}>{post.excerpt}</p>
          
          <div className={styles.articleInfoBar}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={15} /> {post.author}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={15} /> <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={15} /> {post.readTime}
            </span>
          </div>
        </header>

        {/* Article Body */}
        <div className={styles.articleBody}>
          {tariffGuide && (
            <p>
              Rates, eligibility and peak hours can change. Match any examples below to your billing period and check your provider’s tariff schedule before relying on them.
              {' '}<a href="https://nepra.org.pk/">NEPRA</a> · <a href="https://ke.com.pk/tariff-structure/">K-Electric tariff structure</a>
            </p>
          )}
          {renderContent(post.content)}
        </div>

        {/* Interactive CTA Banner */}
        {(scannerGuide || tariffGuide) && <div className={styles.ctaBox}>
          <h3 className={styles.ctaBoxTitle}>
            {scannerGuide ? 'Read your digital meter photo' : 'Pakistan electricity bill estimate'}
          </h3>
          <p className={styles.ctaBoxText}>
            {scannerGuide
              ? 'Scan a photo or enter the kWh reading manually in your browser.'
              : 'Check your usage against the 200-unit threshold and estimate your bill.'}
          </p>
          <div className={styles.ctaBoxButtons}>
            {!scannerGuide && <Link
              href="/protected-slab-calculator"
              className={styles.navBtnPrimary}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.6rem', fontSize: '1rem' }}
            >
              <Calculator size={18} /> Open Slab Calculator
            </Link>}
            {scannerGuide && <Link
              href="/tools/read-digital-lcd-meter"
              className={styles.navBtn}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.6rem', fontSize: '1rem', background: 'rgba(255,255,255,0.1)' }}
            >
              <Camera size={18} /> Open Digital Meter Scanner
            </Link>}
          </div>
        </div>}

        {/* FAQs */}
        {post.faqs && post.faqs.length > 0 && (
          <div style={{ marginTop: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginBottom: '1.5rem' }}>
              Frequently Asked Questions (FAQs)
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {post.faqs.map((faq, i) => (
                <div key={i} style={{ background: '#ffffff', padding: '1.2rem', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(15,23,42,0.04)' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#2563eb', marginBottom: '0.4rem' }}>
                    {faq.question}
                  </h3>
                  <p style={{ fontSize: '0.98rem', color: '#475569', lineHeight: 1.6 }}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {scannerGuide && (
          <nav aria-label="Related meter guides">
            <h2>More meter reading guides</h2>
            <ul>
              {[
                { slug: 'how-to-take-electric-meter-photo-for-scanner', label: 'How to take a clear meter photo' },
                { slug: 'check-electricity-meter-reading-against-bill', label: 'How to compare your reading with your bill' },
                { slug: 'how-to-read-analog-dial-digital-electric-meters-kwh-guide', label: 'How to read analog and digital meters' },
              ].filter((guide) => guide.slug !== post.slug).map((guide) => (
                <li key={guide.slug}><Link href={'/blog/' + guide.slug}>{guide.label}</Link></li>
              ))}
            </ul>
          </nav>
        )}
      </article>

      {/* Footer */}
      <Footer maxWidth="820px" />
    </div>
  )
}
