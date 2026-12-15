import { expect, test } from 'vitest'
import { splitEvents } from './events'
import type { ProjectEvent } from './types'

const event = (id: number, held_on: string): ProjectEvent => ({
  id,
  held_on,
  title_uk: '',
  title_en: '',
  kind: 'seminar',
  participants: null,
  url: null,
})

test('майбутні від найближчого, минулі від останнього', () => {
  const list = [
    event(1, '2026-01-01'),
    event(2, '2027-01-01'),
    event(3, '2026-06-01'),
    event(4, '2026-12-15'),
  ]
  const { upcoming, past } = splitEvents(list, '2026-12-15')
  expect(upcoming.map((e) => e.id)).toEqual([4, 2])
  expect(past.map((e) => e.id)).toEqual([3, 1])
})
