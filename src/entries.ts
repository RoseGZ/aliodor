import { getCollection } from 'astro:content';
import { sections, type SectionKey, type Side } from './site';

export async function entriesOf(section: SectionKey) {
  const all = await getCollection(section, (e: any) => !e.data.draft);
  return all.sort((a: any, b: any) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const sideOf = (section: SectionKey, entry?: any): Side | null =>
  sections[section].side ?? entry?.data.side ?? null;
