import AxeBuilder from '@axe-core/playwright'
import type { Locator, Page } from '@playwright/test'
import { expect, PASSWORD, test, USERS } from './fake'

/** Адреса сторінки та її назва українською й англійською */
const PAGES = [
  ['/', 'Про проєкт', 'About'],
  ['/team', 'Команда', 'Team'],
  ['/packages', 'Робочі пакети', 'Work packages'],
  ['/publications', 'Публікації', 'Publications'],
  ['/events', 'Заходи', 'Events'],
  ['/kpis', 'Показники', 'Indicators'],
  ['/reports', 'Звіти', 'Reports'],
  ['/news', 'Новини', 'News'],
  ['/search', 'Пошук', 'Search'],
  ['/login', 'Вхід', 'Sign in'],
  ['/nema', 'Сторінку не знайдено', 'Page not found'],
]
const MENU = PAGES.slice(0, -2)

const title = (name: string) => `${name} — Science Reporting Portal`

async function tabTo(page: Page, target: Locator) {
  await page.keyboard.press('Tab')
  await expect(target).toBeFocused()
  await expect(target).toBeInViewport()
  await expect(target).toHaveCSS('outline-style', 'solid')
}

test('4а. Дано відвідувач без миші на головній, коли він натискає Tab і Enter, тоді видимий фокус обходить меню й кожен пункт відкривається', async ({
  page,
}) => {
  for (const [index, [path, name]] of MENU.entries()) {
    await page.goto('')
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await tabTo(page, page.getByRole('link', { name: 'Перейти до вмісту' }))
    for (const [, item] of MENU.slice(0, index + 1))
      await tabTo(page, page.getByRole('link', { name: item, exact: true }))
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(`#${path}`)
    await expect(page).toHaveTitle(title(name))
  }
})

test('4б. Дано відвідувач без миші на сторінці публікацій, коли він обирає «Перейти до вмісту», тоді фокус минає меню, а сторінка не змінюється', async ({
  page,
}) => {
  await page.goto('#/publications')
  await expect(page.getByText('Знайдено: 2')).toBeVisible()
  await tabTo(page, page.getByRole('link', { name: 'Перейти до вмісту' }))
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await tabTo(page, page.getByLabel('Рік'))
  await expect(page).toHaveURL('#/publications')
})

test('4в. Дано виконавець без миші на сторінці входу, коли він заповнює форму й натискає Enter, тоді потрапляє в кабінет', async ({
  page,
}) => {
  await page.goto('#/login')
  await tabTo(page, page.getByRole('link', { name: 'Перейти до вмісту' }))
  await page.keyboard.press('Enter')
  await tabTo(page, page.getByLabel('Пошта'))
  await page.keyboard.type(USERS.member)
  await tabTo(page, page.getByLabel('Пароль'))
  await page.keyboard.type(PASSWORD)
  await tabTo(page, page.getByRole('button', { name: 'Увійти' }))
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Кабінет' })).toBeVisible()
  await expect(page.getByText('Виконавець')).toBeVisible()
})

for (const [column, lang, button] of [
  [1, 'українською', 'UA'],
  [2, 'англійською', 'EN'],
] as const)
  test(`5. Дано телефон завширшки 360 px, коли відвідувач відкриває публічні сторінки ${lang}, тоді axe не знаходить порушень і немає горизонтальної прокрутки`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto('')
    await page.getByRole('button', { name: button }).click()
    for (const names of PAGES) {
      const path = names[0]
      await page.goto(`#${path}`)
      await expect(page).toHaveTitle(title(names[column]))
      await expect(page.getByText(/^(Завантаження|Loading)…$/)).toHaveCount(0)

      const { violations } = await new AxeBuilder({ page })
        // WCAG 2.2 AA: у axe це правило типово вимкнене
        .options({ rules: { 'target-size': { enabled: true } } })
        .analyze()
      const found = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)
      expect.soft(found, `axe: ${path}`).toEqual([])
      const width = await page.evaluate(() => document.documentElement.scrollWidth)
      expect.soft(width, `ширина: ${path}`).toBeLessThanOrEqual(360)
    }
  })
