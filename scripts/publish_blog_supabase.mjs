import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

// Read credentials from .env.local
const envPath = path.join(process.cwd(), '.env.local')
const envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : ''
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || envContent.match(/^NEXT_PUBLIC_SUPABASE_URL=(.*)/m)?.[1]?.trim()
const supabaseKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY ||
                    envContent.match(/^SUPABASE_SERVICE_ROLE_KEY=(.*)/m)?.[1]?.trim()

if (!supabaseUrl || !supabaseKey) {
  console.error('Publishing requires the Supabase URL and a server-side secret or service role key.')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
})

/**
 * Direct Blog Publisher to Supabase
 * Usage: node scripts/publish_blog_supabase.mjs <path-to-json-post>
 */
export async function publishPost(postData) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(postData.slug || '') ||
      (postData.status != null && !['draft', 'in_review', 'published'].includes(postData.status)) ||
      !['title', 'excerpt', 'content'].every((field) => typeof postData[field] === 'string' && postData[field].trim())) {
    throw new Error('Provide a lowercase slug, title, excerpt, content and a valid status.')
  }

  const { data: existing, error: lookupError } = await supabase
    .from('blog_posts')
    .select('status, published_at')
    .eq('slug', postData.slug)
    .maybeSingle()
  if (lookupError) throw lookupError
  const status = postData.status ?? existing?.status ?? 'draft'

  console.log(`🚀 Publishing post: "${postData.title}" (${postData.slug})...`)
  
  const payload = {
    slug: postData.slug,
    title: postData.title,
    excerpt: postData.excerpt,
    content: postData.content,
    author: postData.author || 'Read Meter Energy Team',
    read_time: postData.readTime || postData.read_time || '5 min read',
    category: postData.category || 'Energy Saving',
    tags: postData.tags || [],
    faqs: postData.faqs || [],
    status,
    published_at: postData.publishedAt || postData.published_at ||
      (existing?.status === 'published' ? existing.published_at : null) || new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
  if ('seoTitle' in postData) payload.seo_meta_title = postData.seoTitle || null
  if ('seoDescription' in postData) payload.seo_meta_description = postData.seoDescription || null

  const { data, error } = await supabase
    .from('blog_posts')
    .upsert(payload, { onConflict: 'slug' })
    .select()

  if (error) {
    console.error('❌ Supabase publish error:', error.message)
    return { success: false, error }
  }

  console.log(`Saved to Supabase (${status}).`)
  if (status === 'published') console.log(`https://www.readmeter.online/blog/${postData.slug}`)
  return { success: true, data }
}

// CLI Runner if called directly with a JSON file
if (process.argv[2]) {
  const filePath = path.resolve(process.argv[2])
  try {
    const postJson = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    const result = await publishPost(postJson)
    if (!result.success) process.exitCode = 1
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
