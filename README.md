# Read Meter ⚡

**Read Meter** (`https://www.readmeter.online`) is a smart electricity meter tracking web platform with AI OCR camera scanning, sub-meter billing calculation, tariff slab protection warnings (e.g. K-Electric / LESCO / FESCO), and Web Push reading reminders.

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

### Publish blog posts without deploying

In the production Supabase Dashboard, open **Table Editor → public.blog_posts**. Create a row with a unique lowercase `slug`, a clear `title`, an `excerpt`, Markdown `content`, and a `category`. Set `status` to `draft` while editing. Set it to `published` and set `published_at` when ready. Keep the slug and original publication date stable when revising a live post, and update `updated_at` for substantive edits.

Optionally fill in `seo_meta_title` and `seo_meta_description`. Leave the brand suffix out of the title; the site adds it. Use one search intent per post, link to the relevant Read Meter tool, and source any rates or tariffs with their effective date. After publishing, check `/blog/<slug>` and `/sitemap.xml`. The site refreshes cached blog data on a one-minute interval.

For scripted publishing, run `node scripts/publish_blog_supabase.mjs path/to/post.json` with a server-side Supabase secret. JSON posts use `slug`, `title`, `excerpt`, `content`, `category`, and optional `seoTitle` and `seoDescription`. Set `status` explicitly to `published` to go live. The six older starter guides still have repo fallbacks. The meter-photo and meter-to-bill guides are managed entirely in Supabase, so setting either to draft unpublishes it. Newly published Supabase posts need no repo entry.


The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
