import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPublications } from '../api'
import { useAuth } from '../auth'
import { useI18n } from '../i18n'
import { Load } from '../Load'
import { filterPublications, yearsOf, type Filters } from '../publications'
import type { Indexing, Publication } from '../types'

export const INDEXING: Indexing[] = ['scopus', 'wos', 'professional', 'none']
const NO_FILTERS: Filters = { year: null, indexing: null }

export function Publications() {
  const { t } = useI18n()
  const { user } = useAuth()
  return (
    <>
      <h1>{t('publications')}</h1>
      {user?.role && (
        <p>
          <Link to="/publications/new">{t('addPublication')}</Link>
        </p>
      )}
      <Load from={getPublications}>{(list) => <PublicationList list={list} />}</Load>
    </>
  )
}

function PublicationList({ list }: { list: Publication[] }) {
  const { t } = useI18n()
  const [filters, setFilters] = useState(NO_FILTERS)
  const shown = filterPublications(list, filters)
  const year = useRef<HTMLSelectElement>(null)

  function reset() {
    setFilters(NO_FILTERS)
    // Кнопка зникає разом із повідомленням, тож без цього фокус губиться
    year.current?.focus()
  }

  return (
    <>
      <div className="filters">
        <label>
          {t('year')}
          <select
            ref={year}
            value={filters.year ?? ''}
            onChange={(e) => setFilters({ ...filters, year: e.target.value ? Number(e.target.value) : null })}
          >
            <option value="">{t('all')}</option>
            {yearsOf(list).map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label>
          {t('indexing')}
          <select
            value={filters.indexing ?? ''}
            onChange={(e) =>
              setFilters({ ...filters, indexing: (e.target.value || null) as Indexing | null })
            }
          >
            <option value="">{t('all')}</option>
            {INDEXING.map((i) => (
              <option key={i} value={i}>
                {t(i)}
              </option>
            ))}
          </select>
        </label>
        <p role="status">
          {t('found')}: {shown.length}
        </p>
      </div>
      {shown.length ? (
        shown.map((p) => (
          <article className="card publication" key={p.id}>
            <h2>{p.title}</h2>
            <p className="muted">{[p.authors, p.venue, p.year].filter(Boolean).join(' · ')}</p>
            <p>
              {t(p.kind)} · {t(p.indexing)}
              {p.doi && (
                <>
                  {' · '}
                  <a href={`https://doi.org/${p.doi}`}>DOI: {p.doi}</a>
                </>
              )}
            </p>
          </article>
        ))
      ) : (
        <>
          <p>{t('nothingFound')}</p>
          <button onClick={reset}>{t('resetFilters')}</button>
        </>
      )}
    </>
  )
}
