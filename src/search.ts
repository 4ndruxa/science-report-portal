import type { NewsItem, Publication } from './types'

/** Різні знаки апострофа та різний запис «й» і «ї» в Unicode вважаємо однаковими */
const normalize = (text: string) =>
  text
    .normalize('NFC')
    .replace(/[’ʼ‘`]/g, "'")
    .toLowerCase()

/** Усі слова запиту мають бути в тексті, порядок і регістр не важливі */
export function matches(query: string, ...texts: (string | null)[]) {
  const text = normalize(texts.join(' '))
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return words.length > 0 && words.every((w) => text.includes(w))
}

export const search = (query: string, publications: Publication[], news: NewsItem[]) => ({
  publications: publications.filter((p) => matches(query, p.title, p.authors, p.venue)),
  news: news.filter((n) => matches(query, n.title_uk, n.title_en, n.body_uk, n.body_en)),
})
