// One place for the site's name, sections and link helper.
export const site = {
  name: 'Aliodor',
  description: 'Security from both sides: calm guides for defenders by day, lab write-ups by night.',
};

export type Side = 'day' | 'night';

// side: 'day' = blue team material, 'night' = red team material,
// null = follows whatever the visitor last saw (or their local time).
export const sections = {
  guides: {
    title: 'Guides',
    side: 'day' as Side | null,
    blurb: 'Step-by-step help for real incidents, from a locked account to a suspicious login.',
  },
  learn: {
    title: 'Learn',
    side: 'day' as Side | null,
    blurb: 'Plain-language foundations for people starting from zero.',
  },
  labs: {
    title: 'Labs',
    side: 'night' as Side | null,
    blurb: 'Write-ups of retired lab machines: how the attack works, and what would have stopped it.',
  },
  blog: {
    title: 'Blog',
    side: null as Side | null,
    blurb: 'Notes, opinions and things learned along the way.',
  },
  work: {
    title: 'Work',
    side: null as Side | null,
    blurb: 'Projects, tools and research of my own.',
  },
};

export type SectionKey = keyof typeof sections;
export const sectionKeys = Object.keys(sections) as SectionKey[];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => base + path;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
