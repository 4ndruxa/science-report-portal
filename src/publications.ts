import type { Indexing, Publication } from './types'

export interface Filters {
  year: number | null
  indexing: Indexing | null
}

export const filterPublications = (list: Publication[], { year, indexing }: Filters) =>
  list.filter((p) => (year === null || p.year === year) && (indexing === null || p.indexing === indexing))

/** Роки без повторів, від найновішого */
export const yearsOf = (list: Publication[]) => [...new Set(list.map((p) => p.year))].sort((a, b) => b - a)
