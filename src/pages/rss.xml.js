import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../site';

export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const names = ['blog', 'guides', 'learn', 'labs'];
  const items = [];
  for (const name of names) {
    for (const entry of await getCollection(name, (e) => !e.data.draft && !e.id.startsWith('el/'))) {
      items.push({
        title: entry.data.title,
        description: entry.data.description,
        pubDate: entry.data.date,
        link: `${base}/${name}/${entry.id}/`,
      });
    }
  }
  items.sort((a, b) => b.pubDate - a.pubDate);
  return rss({ title: site.name, description: site.description, site: context.site, items });
}
