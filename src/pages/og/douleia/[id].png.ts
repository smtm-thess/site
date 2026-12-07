import type { APIRoute } from 'astro';
import { allTopics, type Topic } from '../../../lib/douleia';
import { ogPng, upper } from '../../../lib/og';
import { SECTION } from '../../../consts';

// Η εικόνα κοινοποίησης κάθε κειμένου της ενότητας για τη δουλειά μας
export async function getStaticPaths() {
  const topics = (await allTopics()).filter((t) => !t.data.soon);
  return topics.map((t) => ({ params: { id: t.id }, props: { t } }));
}

export const GET: APIRoute = async ({ props }) => {
  const t = (props as { t: Topic }).t;
  const png = await ogPng({
    title: t.data.og?.title ?? t.data.title,
    kicker: upper(SECTION.title),
    line: t.data.og?.line ?? upper(`${t.data.number.value}`),
  });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
