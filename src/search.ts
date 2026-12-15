import type { NewsItem, Publication } from './types'

/** Усі слова запиту мають бути в тексті, порядок і регістр не важливі */
export function matches(query: string, ...texts: (string | null)[]) {
  const text = texts.join(' ').toLowerCase()
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return words.length > 0 && words.every((w) => text.includes(w))
}

export const search = (query: string, publications: Publication[], news: NewsItem[]) => ({
  publications: publications.filter((p) => matches(query, p.title, p.authors, p.venue)),
  news: news.filter((n) => matches(query, n.title_uk, n.title_en, n.body_uk, n.body_en)),
})
