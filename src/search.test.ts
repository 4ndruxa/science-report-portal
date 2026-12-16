import { expect, test } from 'vitest'
import { matches } from './search'

test('усі слова, без огляду на порядок і регістр', () => {
  expect(matches('ПОШУК методи', 'Методи семантичного пошуку')).toBe(true)
  expect(matches('пошук моделі', 'Методи семантичного пошуку')).toBe(false)
  expect(matches('автор', 'Назва', 'Автор А.', null)).toBe(true)
})

test('порожній запит нічого не знаходить', () => {
  expect(matches('   ', 'Будь-який текст')).toBe(false)
})

test('апостроф і розкладені літери не заважають', () => {
  expect(matches("комп'ютерних", 'кафедра комп’ютерних наук')).toBe(true)
  expect(matches('комп’ютерних', "кафедра комп'ютерних наук")).toBe(true)
  expect(matches('україна', 'Україна'.normalize('NFD'))).toBe(true)
})
