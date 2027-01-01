-- Site visitors can read published posts. Project editors publish through
-- the Supabase Dashboard or an authorized server-side client.
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow full access for authenticated admins" ON public.blog_posts;
DROP POLICY IF EXISTS "Allow public read on published blog posts" ON public.blog_posts;
CREATE POLICY "Allow public read on published blog posts"
  ON public.blog_posts
  FOR SELECT TO anon, authenticated
  USING (status = 'published');
