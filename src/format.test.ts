import { expect, test } from 'vitest'
import { formatDate } from './format'

test('дата не залежить від часового поясу', () => {
  expect(formatDate('2026-01-01')).toBe('01.01.2026')
  expect(formatDate('2026-12-31T23:30:00+00:00')).toBe('31.12.2026')
})
