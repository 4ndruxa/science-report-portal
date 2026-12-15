import { useState } from 'react'
import { getNews, getPublications } from '../api'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'
import { search } from '../search'
import type { NewsItem, Publication } from '../types'

const load = () => Promise.all([getPublications(), getNews()])

export function Search() {
  const { t } = useI18n()
  return (
    <>
      <h1>{t('search')}</h1>
      <Load from={load}>
        {([publications, news]) => <SearchBox publications={publications} news={news} />}
      </Load>
    </>
  )
}

function SearchBox({ publications, news }: { publications: Publication[]; news: NewsItem[] }) {
  const { t, pick } = useI18n()
  const [query, setQuery] = useState('')
  const found = search(query, publications, news)
  const count = found.publications.length + found.news.length
  return (
    <>
      <div className="field">
        <label htmlFor="query">{t('searchLabel')}</label>
        <input id="query" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <p role="status">{query.trim() && (count ? `${t('found')}: ${count}` : t('nothingFound'))}</p>
      {found.publications.length > 0 && (
        <section>
          <h2>{t('publications')}</h2>
          <ul>
            {found.publications.map((p) => (
              <li key={p.id}>
                {p.title} <span className="muted">{[p.authors, p.year].join(' · ')}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {found.news.length > 0 && (
        <section>
          <h2>{t('news')}</h2>
          <ul>
            {found.news.map((n) => (
              <li key={n.id}>
                {pick(n, 'title')} <span className="muted">{formatDate(n.published_on)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
