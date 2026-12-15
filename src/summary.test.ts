import { expect, test } from 'vitest'
import { isPeriod, summarize } from './summary'
import type { Deliverable, ProjectEvent, Publication, WorkPackage } from './types'

const publication = (id: number, published_on: string) => ({ id, published_on }) as Publication
const event = (id: number, held_on: string) => ({ id, held_on }) as ProjectEvent
const result = (code: string, due_on: string, status: Deliverable['status']) =>
  ({ code, due_on, status }) as Deliverable

test('межі періоду включно, невиконані результати не входять', () => {
  const s = summarize(
    { from: '2026-01-01', to: '2026-06-30' },
    {
      publications: [
        publication(1, '2026-01-01'),
        publication(2, '2026-06-30'),
        publication(3, '2026-07-01'),
      ],
      events: [event(1, '2025-12-31'), event(2, '2026-05-20')],
      packages: [
        { deliverables: [result('D1.1', '2026-03-31', 'done'), result('D1.2', '2026-06-30', 'in_progress')] },
        { deliverables: [result('D2.1', '2026-08-31', 'done')] },
      ] as WorkPackage[],
    },
  )
  expect(s.publications.map((p) => p.id)).toEqual([1, 2])
  expect(s.events.map((e) => e.id)).toEqual([2])
  expect(s.deliverables.map((d) => d.code)).toEqual(['D1.1'])
})

test('період: обидві дати і правильний порядок', () => {
  expect(isPeriod({ from: '2026-01-01', to: '2026-01-01' })).toBe(true)
  expect(isPeriod({ from: '2026-02-01', to: '2026-01-01' })).toBe(false)
  expect(isPeriod({ from: '', to: '2026-01-01' })).toBe(false)
})
