import { expect, test } from 'vitest'
import { isOverdue, packageStatus, today } from './status'

test('прострочення: лише невиконане і лише після терміну', () => {
  expect(isOverdue({ due_on: '2026-11-30', status: 'in_progress' }, '2026-12-01')).toBe(true)
  expect(isOverdue({ due_on: '2026-11-30', status: 'in_progress' }, '2026-11-30')).toBe(false)
  expect(isOverdue({ due_on: '2026-11-30', status: 'done' }, '2026-12-01')).toBe(false)
})

test('стан пакета', () => {
  expect(packageStatus([])).toBe('planned')
  expect(packageStatus([{ status: 'planned' }, { status: 'planned' }])).toBe('planned')
  expect(packageStatus([{ status: 'done' }, { status: 'planned' }])).toBe('in_progress')
  expect(packageStatus([{ status: 'done' }, { status: 'done' }])).toBe('done')
})

test('поточна дата з ведучими нулями', () => {
  expect(today(new Date(2026, 0, 5))).toBe('2026-01-05')
})
