import { expect, signIn, test } from './fake'

test('1. Дано відвідувач на головній, коли він відкриває публікації й обирає рік, тоді бачить лише публікації цього року', async ({
  page,
}) => {
  await page.goto('')
  await page.getByRole('link', { name: 'Публікації' }).click()
  await expect(page.getByText('Знайдено: 2')).toBeVisible()

  await page.getByLabel('Рік').selectOption('2025')

  await expect(page.getByText('Знайдено: 1')).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(1)
  await expect(page.getByRole('heading', { name: 'Векторні подання текстів' })).toBeVisible()
})

test('2. Дано виконавець увійшов, коли він додає публікацію, тоді вона з’являється у списку', async ({
  page,
}) => {
  await signIn(page, 'member')
  await page.getByRole('link', { name: 'Публікації' }).click()
  await expect(page.getByText('Знайдено: 2')).toBeVisible()
  await page.getByRole('link', { name: 'Додати публікацію' }).click()

  await page.getByLabel('Назва').fill('Нова стаття виконавця')
  await page.getByLabel('Автори').fill('Виконавець В.')
  await page.getByLabel('Дата публікації').fill('2024-09-01')
  await page.getByLabel('DOI').fill('https://doi.org/10.1000/nova')
  await page.getByLabel('Індексація').selectOption('Фахове видання')
  await page.getByRole('button', { name: 'Зберегти' }).click()

  await expect(page.getByText('Знайдено: 3')).toBeVisible()
  const added = page.getByRole('article').filter({ hasText: 'Нова стаття виконавця' })
  await expect(added).toContainText('Виконавець В. · 2024')
  await expect(added).toContainText('Стаття · Фахове видання')
  await expect(added.getByRole('link')).toHaveAttribute('href', 'https://doi.org/10.1000/nova')
})

test('3. Дано керівник увійшов, коли він формує зведення за період, тоді бачить результати лише цього періоду', async ({
  page,
}) => {
  await signIn(page, 'manager')
  await page.getByRole('link', { name: 'Зведення за період' }).click()

  await page.getByLabel('Від').fill('2025-01-01')
  await page.getByLabel('До').fill('2025-12-31')
  await page.getByRole('button', { name: 'Сформувати' }).click()

  await expect(page.getByText('01.01.2025 — 31.12.2025')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Публікації: 1' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Заходи: 1' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /^Виконані результати.*: 1$/ })).toBeVisible()
  await expect(page.getByRole('main').getByRole('listitem')).toHaveText([
    'Прикладна О.. Векторні подання текстів. 10.03.2025',
    'Семінар із пошуку. Семінар, 15.05.2025',
    'D1.1 Огляд літератури',
  ])
})
