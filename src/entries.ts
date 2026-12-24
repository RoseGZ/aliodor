import { getCollection } from 'astro:content';
import { sections, type SectionKey, type Side } from './site';
import type { Lang } from './i18n';

// Greek entries live in an "el" folder inside each section: guides/el/some-guide.md.
const isGreek = (id: string) => id.startsWith('el/');
export const slugOf = (entry: any) => entry.id.replace(/^el\//, '');

export async function entriesOf(section: SectionKey, lang: Lang = 'en') {
  const all = await getCollection(section, (e: any) => !e.data.draft && isGreek(e.id) === (lang === 'el'));
  return all.sort((a: any, b: any) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const sideOf = (section: SectionKey, entry?: any): Side | null =>
  sections[section].side ?? entry?.data.side ?? null;
