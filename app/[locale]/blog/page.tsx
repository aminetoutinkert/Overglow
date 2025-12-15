import { getAllPosts } from '@/lib/blog';
import BlogListClient from '@/components/blog/BlogListClient';

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const posts = getAllPosts(locale);

  return <BlogListClient posts={posts} locale={locale} />;
}
