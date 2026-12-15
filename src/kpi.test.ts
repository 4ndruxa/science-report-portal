import { expect, test } from 'vitest'
import { kpiPercent } from './kpi'

test('відсоток виконання показника', () => {
  expect(kpiPercent({ plan: 4, fact: 1 })).toBe(25)
  expect(kpiPercent({ plan: 3, fact: 1 })).toBe(33)
  expect(kpiPercent({ plan: 2, fact: 3 })).toBe(150)
  expect(kpiPercent({ plan: 5, fact: 0 })).toBe(0)
})

test('без плану відсотка немає', () => {
  expect(kpiPercent({ plan: null, fact: 2 })).toBeNull()
  expect(kpiPercent({ plan: 0, fact: 2 })).toBeNull()
})
