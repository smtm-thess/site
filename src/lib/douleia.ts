import { getCollection, type CollectionEntry } from 'astro:content';
import { SECTION } from '../consts';
import { u } from './url';

export type Topic = CollectionEntry<'douleia'>;

// Όλα τα κείμενα της ενότητας με τη σειρά τους (πρώτος ο μηχανισμός).
// Τα «έρχεται» (soon) μένουν στη λίστα χωρίς δική τους σελίδα.
export async function allTopics(): Promise<Topic[]> {
  const list = await getCollection('douleia', (e) => !e.data.draft);
  return list.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

export const topicHref = (t: Topic) => u(`${SECTION.href}${t.id}/`);
export const topicOg = (t: Topic) => `/og/douleia/${t.id}.png`;
