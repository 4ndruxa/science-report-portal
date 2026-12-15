import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import { App } from './App'

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('головна сторінка відкривається', () => {
  open('/')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Сайт звітності')
})

test('невідома адреса показує повідомлення і посилання на головну', () => {
  open('/nema')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('не знайдено')
  expect(screen.getByRole('link', { name: 'На головну' })).toBeInTheDocument()
})
