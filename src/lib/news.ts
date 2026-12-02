import { getCollection } from 'astro:content';

// German long date, e.g. "2. Dezember 2026".
export const formatNewsDate = (date: Date) =>
  date.toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

// All news posts, newest first.
export const getNewsItems = async () =>
  (await getCollection('aktuelles')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
