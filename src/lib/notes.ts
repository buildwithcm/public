import type { CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface EnrichedPost {
  entry: PostEntry;
  slug: string;
  subjectOrder: number;
  wordCount: number;
  readingMinutes: number;
  plainSearchText: string;
}

export interface SubjectGroup {
  subject: string;
  subjectOrder: number;
  description: string;
  chapters: EnrichedPost[];
  totalMinutes: number;
}

export const DEFAULT_SUBJECT_ORDER: Record<string, number> = {
  Pharmaceutics: 1,
  'Pharmaceutical Chemistry': 2,
  Pharmacognosy: 3,
  'Human Anatomy & Physiology': 4,
  'Social Pharmacy': 5,
};

export const SUBJECT_DESCRIPTIONS: Record<string, string> = {
  Pharmaceutics:
    'Pharmacopoeia standards, metrology, unit operations, tablets, capsules, and sterile dosage forms.',
  'Pharmaceutical Chemistry':
    'Limit tests, volumetric titrations, inorganic drugs, buffers, and medicinal heterocycles.',
  Pharmacognosy:
    'Classification of crude drugs, adulteration, evaluation methods, and phytoconstituent tests.',
  'Human Anatomy & Physiology':
    'Cell biology, tissues, skeletal system, blood, cardiovascular, respiratory, digestive, and nervous systems.',
  'Social Pharmacy':
    'WHO health concepts, nutrition, epidemiology, communicable diseases, and national health programmes.',
};

export function getSubjectOrder(entry: PostEntry): number {
  return (
    entry.data.subjectOrder ??
    DEFAULT_SUBJECT_ORDER[entry.data.topic] ??
    99
  );
}

export function stripMarkdownForSearch(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[`*_~#|>\-[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function enrichPosts(entries: PostEntry[]): EnrichedPost[] {
  const enriched = entries.map((entry) => {
    const rawBody = entry.body ?? '';
    const words = rawBody.trim().split(/\s+/).filter(Boolean).length;
    const readingMinutes = Math.max(1, Math.round(words / 220));
    const slug = entry.id.replace(/\.md$/, '');

    return {
      entry,
      slug,
      subjectOrder: getSubjectOrder(entry),
      wordCount: words,
      readingMinutes,
      plainSearchText: stripMarkdownForSearch(rawBody),
    };
  });

  return enriched.sort((a, b) => {
    if (a.subjectOrder !== b.subjectOrder) {
      return a.subjectOrder - b.subjectOrder;
    }
    if (a.entry.data.chapter !== b.entry.data.chapter) {
      return a.entry.data.chapter - b.entry.data.chapter;
    }
    return b.entry.data.pubDate.getTime() - a.entry.data.pubDate.getTime();
  });
}

export function groupPostsBySubject(posts: EnrichedPost[]): SubjectGroup[] {
  const map = new Map<string, EnrichedPost[]>();

  for (const post of posts) {
    const subject = post.entry.data.topic;
    const list = map.get(subject) ?? [];
    list.push(post);
    map.set(subject, list);
  }

  return Array.from(map.entries())
    .map(([subject, chapters]) => {
      const sortedChapters = [...chapters].sort((a, b) => {
        if (a.entry.data.chapter !== b.entry.data.chapter) {
          return a.entry.data.chapter - b.entry.data.chapter;
        }
        return b.entry.data.pubDate.getTime() - a.entry.data.pubDate.getTime();
      });

      const subjectOrder = Math.min(
        ...sortedChapters.map((c) => c.subjectOrder)
      );
      const totalMinutes = sortedChapters.reduce(
        (sum, c) => sum + c.readingMinutes,
        0
      );

      return {
        subject,
        subjectOrder,
        description:
          SUBJECT_DESCRIPTIONS[subject] ||
          `Curated Markdown chapters covering ${subject.toLowerCase()}.`,
        chapters: sortedChapters,
        totalMinutes,
      };
    })
    .sort((a, b) => a.subjectOrder - b.subjectOrder);
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(date);
}
