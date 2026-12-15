import { expect, test } from 'vitest'
import { cleanDoi, filterPublications, isDoi, yearsOf } from './publications'
import type { Indexing, Publication } from './types'

const pub = (id: number, year: number, indexing: Indexing): Publication => ({
  id,
  year,
  indexing,
  title: `Назва ${id}`,
  authors: 'Автор',
  venue: null,
  published_on: `${year}-05-01`,
  doi: null,
  kind: 'article',
})
const list = [pub(1, 2025, 'scopus'), pub(2, 2026, 'scopus'), pub(3, 2026, 'none')]
const ids = (p: Publication[]) => p.map((x) => x.id)

test('фільтри діють разом', () => {
  expect(ids(filterPublications(list, { year: 2026, indexing: 'scopus' }))).toEqual([2])
  expect(ids(filterPublications(list, { year: 2026, indexing: null }))).toEqual([2, 3])
  expect(ids(filterPublications(list, { year: null, indexing: null }))).toEqual([1, 2, 3])
  expect(filterPublications(list, { year: 2025, indexing: 'none' })).toEqual([])
})

test('роки без повторів, від найновішого', () => {
  expect(yearsOf(list)).toEqual([2026, 2025])
})

test('DOI приймаємо і як адресу', () => {
  expect(cleanDoi(' https://doi.org/10.1000/xyz123 ')).toBe('10.1000/xyz123')
  expect(cleanDoi('doi: 10.1000/xyz123')).toBe('10.1000/xyz123')
  expect(isDoi('10.1000/xyz123')).toBe(true)
  expect(isDoi('11.1000/xyz')).toBe(false)
  expect(isDoi('10.1000')).toBe(false)
})
