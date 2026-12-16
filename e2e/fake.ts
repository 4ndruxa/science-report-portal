import { test as base, expect, type Page, type Route } from '@playwright/test'

const SITE = 'http://localhost:4190'
const SUPABASE = 'https://example.supabase.co'
export const PASSWORD = 'e2e-password'

export const USERS = {
  member: 'vykonavets@example.com',
  manager: 'kerivnyk@example.com',
}
type Role = keyof typeof USERS

const ORDER_DESC = /^(\w+)\.desc$/

const seed = (): Record<string, Record<string, unknown>[]> => ({
  project: [
    {
      title_uk: 'Семантичний пошук наукових публікацій',
      title_en: 'Semantic Search of Research Publications',
      number: '0126U000001',
      funder_uk: 'МОН України',
      funder_en: 'Ministry of Education and Science of Ukraine',
      program_uk: 'Науково-дослідна робота',
      program_en: 'Research project',
      starts_on: '2025-01-01',
      ends_on: '2027-12-31',
      abstract_uk: 'Анотація проєкту.',
      abstract_en: 'Project abstract.',
      goal_uk: 'Мета проєкту.',
      goal_en: 'Project goal.',
      tasks_uk: ['Перше завдання', 'Друге завдання'],
      tasks_en: ['First objective', 'Second objective'],
    },
  ],
  team_members: [
    {
      id: 1,
      position: 1,
      name_uk: 'Олена Прикладна',
      name_en: 'Olena Prykladna',
      role_uk: 'Керівниця',
      role_en: 'Principal investigator',
      affiliation_uk: 'ЗУНУ',
      affiliation_en: 'WUNU',
      orcid: '0000-0002-1825-0097',
    },
  ],
  news: [
    {
      id: 1,
      title_uk: 'Запуск проєкту',
      title_en: 'Project launch',
      body_uk: 'Проєкт розпочато.',
      body_en: 'The project has started.',
      published_on: '2025-02-01',
    },
  ],
  work_packages: [
    {
      code: 'WP1',
      title_uk: 'Аналіз підходів',
      title_en: 'Analysis of approaches',
      starts_on: '2025-01-01',
      ends_on: '2025-12-31',
      deliverables: [
        {
          code: 'D1.1',
          title_uk: 'Огляд літератури',
          title_en: 'Literature review',
          due_on: '2025-06-30',
          status: 'done',
        },
        {
          code: 'D1.2',
          title_uk: 'Експериментальне порівняння',
          title_en: 'Experimental comparison',
          due_on: '2025-12-31',
          status: 'in_progress',
        },
      ],
    },
  ],
  publications: [
    {
      id: 1,
      title: 'Векторні подання текстів',
      authors: 'Прикладна О.',
      venue: 'Вісник прикладів',
      published_on: '2025-03-10',
      year: 2025,
      doi: '10.1000/duzhe-dovhyi-identyfikator-publikatsii-bez-probiliv.2025.0001',
      kind: 'article',
      indexing: 'scopus',
    },
    {
      id: 2,
      title: 'Пошук за змістом',
      authors: 'Зразковий П.',
      venue: 'Збірник тез',
      published_on: '2026-04-20',
      year: 2026,
      doi: null,
      kind: 'thesis',
      indexing: 'none',
    },
  ],
  events: [
    {
      id: 1,
      title_uk: 'Семінар із пошуку',
      title_en: 'Search seminar',
      kind: 'seminar',
      held_on: '2025-05-15',
      participants: 20,
      url: 'https://example.com/materials',
    },
    {
      id: 2,
      title_uk: 'Підсумкова конференція',
      title_en: 'Final conference',
      kind: 'conference',
      held_on: '2099-10-01',
      participants: null,
      url: null,
    },
  ],
  kpis: [
    { id: 1, position: 1, title_uk: 'Статті', title_en: 'Articles', plan: 4, fact: 1 },
    { id: 2, position: 2, title_uk: 'Візити', title_en: 'Visits', plan: null, fact: 7 },
  ],
  reports: [
    {
      id: 1,
      kind: 'interim',
      period_start: '2025-01-01',
      period_end: '2025-12-31',
      status: 'submitted',
      submitted_on: '2026-01-15',
      file_url: 'https://example.com/report.pdf',
    },
    {
      id: 2,
      kind: 'final',
      period_start: '2026-01-01',
      period_end: '2026-12-31',
      status: 'draft',
      submitted_on: null,
      file_url: null,
    },
  ],
  profiles: [
    { id: 'id-member', role: 'member' },
    { id: 'id-manager', role: 'manager' },
  ],
})

/** Мала копія Supabase у пам’яті: вхід, читання таблиць і додавання публікації; false — запит невідомий */
function fakeSupabase() {
  const tables = seed()

  return async (route: Route) => {
    const request = route.request()
    const { pathname, searchParams } = new URL(request.url())
    const method = request.method()
    const reply = async (status: number, json?: unknown) => {
      await route.fulfill({
        status,
        headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
        ...(json === undefined ? {} : { json }),
      })
      return true
    }
    const roleByToken = (Object.keys(USERS) as Role[]).find(
      (role) => request.headers()['authorization'] === `Bearer token-${role}`,
    )
    const user = (role: Role) => ({ id: `id-${role}`, aud: 'authenticated', email: USERS[role] })

    if (method === 'OPTIONS') return reply(204)

    if (pathname === '/auth/v1/token' && searchParams.get('grant_type') === 'password') {
      const { email, password } = request.postDataJSON()
      const role = (Object.keys(USERS) as Role[]).find((r) => USERS[r] === email)
      if (!role || password !== PASSWORD)
        return reply(400, { code: 'invalid_credentials', message: 'Invalid login credentials' })
      return reply(200, {
        access_token: `token-${role}`,
        refresh_token: 'refresh',
        token_type: 'bearer',
        expires_in: 3600,
        user: user(role),
      })
    }
    if (pathname === '/auth/v1/user' && method === 'GET')
      return roleByToken ? reply(200, user(roleByToken)) : reply(401, { message: 'no session' })

    const table = tables[pathname.replace('/rest/v1/', '')]
    if (table && method === 'GET') {
      const id = searchParams.get('id')?.replace('eq.', '')
      const rows = id ? table.filter((row) => row.id === id) : [...table]
      const field = searchParams.get('order')?.match(ORDER_DESC)?.[1]
      if (field) rows.sort((a, b) => String(b[field]).localeCompare(String(a[field])))
      return reply(200, rows)
    }
    if (pathname === '/rest/v1/publications' && method === 'POST') {
      if (!roleByToken) return reply(401, { message: 'row-level security' })
      const row = request.postDataJSON()
      table.push({ ...row, id: table.length + 1, year: Number(row.published_on.slice(0, 4)) })
      return reply(201)
    }
    return false
  }
}

/** Кожен тест має власну базу; запит, якого вона не знає, або запит на інший сайт валить тест */
export const test = base.extend<{ backend: void }>({
  backend: [
    async ({ context }, provide) => {
      const unexpected: string[] = []
      const supabase = fakeSupabase()
      await context.route('**/*', async (route) => {
        const { origin } = new URL(route.request().url())
        if (origin === SITE) return route.continue()
        if (origin === SUPABASE && (await supabase(route))) return
        unexpected.push(`${route.request().method()} ${route.request().url()}`)
        await route.abort()
      })
      await provide()
      expect(unexpected, 'Неочікувані зовнішні запити').toEqual([])
    },
    { auto: true },
  ],
})

export { expect }

export async function signIn(page: Page, role: Role) {
  await page.goto('#/login')
  await page.getByLabel('Пошта').fill(USERS[role])
  await page.getByLabel('Пароль').fill(PASSWORD)
  await page.getByRole('button', { name: 'Увійти' }).click()
  await expect(page.getByRole('heading', { name: 'Кабінет' })).toBeVisible()
}
