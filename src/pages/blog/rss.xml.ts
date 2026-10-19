import rss from '@astrojs/rss';
import { SITE_URL } from '../../config/site';
import { getPublishedPosts, postUrl } from '../../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  return rss({
    title: 'Scopease Blog',
    description:
      'Practical posts for freelancers and small agencies on scope creep, change orders, client approvals, and invoicing extra work.',
    site: SITE_URL,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: postUrl(post),
    })),
  });
}
