import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, test, vi } from 'vitest'
import * as api from './api'
import { App } from './App'

vi.mock('./api')

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

beforeEach(() => {
  localStorage.clear()
  vi.mocked(api.getUser).mockResolvedValue(null)
  vi.mocked(api.getProject).mockResolvedValue({
    title_uk: 'Семантичний пошук',
    title_en: 'Semantic Search',
    number: '01',
    funder_uk: 'МОН України',
    funder_en: 'MES of Ukraine',
    program_uk: 'НДР',
    program_en: 'Research',
    starts_on: '2026-01-01',
    ends_on: '2027-12-31',
    abstract_uk: 'Текст анотації',
    abstract_en: 'Abstract text',
    goal_uk: 'Текст мети',
    goal_en: 'Goal text',
    tasks_uk: ['Перше завдання', 'Друге завдання'],
    tasks_en: ['First', 'Second'],
  })
})

test('US-01: головна показує паспорт проєкту', async () => {
  open('/')
  expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Семантичний пошук')
  for (const text of ['01', 'МОН України', 'НДР', 'Текст анотації', 'Текст мети', 'Друге завдання'])
    expect(screen.getByText(text)).toBeInTheDocument()
  expect(screen.getByText('01.01.2026 — 31.12.2027')).toBeInTheDocument()
})

test('US-02: команда з ORCID і без нього', async () => {
  const member = {
    name_en: 'Name',
    role_uk: 'Виконавець',
    role_en: 'Researcher',
    affiliation_uk: 'ЗУНУ',
    affiliation_en: 'WUNU',
  }
  vi.mocked(api.getTeam).mockResolvedValue([
    { id: 1, name_uk: 'Перший', orcid: '0000-0002-1825-0097', ...member },
    { id: 2, name_uk: 'Другий', orcid: null, ...member },
  ])
  open('/team')
  expect(await screen.findByText('Другий')).toBeInTheDocument()
  expect(screen.getAllByText(/ORCID/)).toHaveLength(1)
  expect(screen.getByRole('link', { name: '0000-0002-1825-0097' })).toHaveAttribute(
    'href',
    'https://orcid.org/0000-0002-1825-0097',
  )
})

test('US-03: новини з датою', async () => {
  vi.mocked(api.getNews).mockResolvedValue([
    {
      id: 1,
      title_uk: 'Запуск',
      title_en: 'Launch',
      body_uk: 'Текст',
      body_en: 'Text',
      published_on: '2026-09-01',
    },
  ])
  open('/news')
  expect(await screen.findByRole('heading', { name: 'Запуск' })).toBeInTheDocument()
  expect(screen.getByText('01.09.2026')).toBeInTheDocument()
})

test('US-03: порожня стрічка', async () => {
  vi.mocked(api.getNews).mockResolvedValue([])
  open('/news')
  expect(await screen.findByText('Новин поки немає.')).toBeInTheDocument()
})

async function fillLogin() {
  await userEvent.type(screen.getByLabelText('Пошта'), 'a@example.com')
  await userEvent.type(screen.getByLabelText('Пароль'), 'secret')
  await userEvent.click(screen.getByRole('button', { name: 'Увійти' }))
}

test('US-07: успішний вхід веде в кабінет із роллю', async () => {
  vi.mocked(api.signIn).mockResolvedValue()
  open('/login')
  await screen.findByRole('heading', { name: 'Вхід' })
  vi.mocked(api.getUser).mockResolvedValue({ email: 'a@example.com', role: 'member' })
  await fillLogin()
  expect(await screen.findByRole('heading', { name: 'Кабінет' })).toBeInTheDocument()
  expect(screen.getByText('Виконавець')).toBeInTheDocument()
})

test('US-07: хибний пароль не уточнює, що саме неправильне', async () => {
  vi.mocked(api.signIn).mockRejectedValue(new Error('Invalid login credentials'))
  open('/login')
  await fillLogin()
  expect(await screen.findByRole('alert')).toHaveTextContent('Перевірте пошту й пароль')
})

test('вхід: якщо профіль не завантажився, видно помилку', async () => {
  vi.mocked(api.signIn).mockResolvedValue()
  open('/login')
  await screen.findByRole('heading', { name: 'Вхід' })
  vi.mocked(api.getUser).mockRejectedValue(new Error('немає зв’язку'))
  await fillLogin()
  expect(await screen.findByRole('alert')).toBeInTheDocument()
})

test('US-07: гостя з кабінету перенаправлено на вхід', async () => {
  open('/cabinet')
  expect(await screen.findByRole('heading', { name: 'Вхід' })).toBeInTheDocument()
})

test('US-06: мова перемикається на тій самій сторінці й запам’ятовується', async () => {
  vi.mocked(api.getNews).mockResolvedValue([
    {
      id: 1,
      title_uk: 'Запуск',
      title_en: 'Launch',
      body_uk: 'Текст',
      body_en: 'Text',
      published_on: '2026-09-01',
    },
  ])
  const { unmount } = open('/news')
  await screen.findByRole('heading', { name: 'Запуск' })
  await userEvent.click(screen.getByRole('button', { name: 'EN' }))
  expect(screen.getByRole('heading', { name: 'News' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Launch' })).toBeInTheDocument()
  unmount()
  open('/news')
  expect(screen.getByRole('heading', { name: 'News' })).toBeInTheDocument()
})

test('US-04: прострочений результат позначено текстом', async () => {
  const d = { title_uk: 'Огляд', title_en: 'Review' }
  vi.mocked(api.getWorkPackages).mockResolvedValue([
    {
      code: 'WP1',
      title_uk: 'Аналіз',
      title_en: 'Analysis',
      starts_on: '2020-01-01',
      ends_on: '2020-06-30',
      deliverables: [
        { code: 'D1.1', due_on: '2020-03-01', status: 'done', ...d },
        { code: 'D1.2', due_on: '2020-06-30', status: 'in_progress', ...d },
      ],
    },
  ])
  open('/packages')
  expect(await screen.findByRole('heading', { name: 'WP1. Аналіз' })).toBeInTheDocument()
  expect(screen.getByRole('row', { name: /D1.1/ })).toHaveTextContent('Виконано')
  expect(screen.getByRole('row', { name: /D1.2/ })).toHaveTextContent('Прострочено')
})

const publication = {
  id: 1,
  title: 'Пошук за змістом',
  authors: 'Автор А.',
  venue: 'Журнал',
  published_on: '2026-05-01',
  year: 2026,
  doi: null,
  kind: 'article' as const,
  indexing: 'scopus' as const,
}

test('US-05: фільтр без збігів і скидання', async () => {
  vi.mocked(api.getPublications).mockResolvedValue([publication])
  open('/publications')
  expect(await screen.findByText('Знайдено: 1')).toBeInTheDocument()
  await userEvent.selectOptions(screen.getByLabelText('Індексація'), 'wos')
  expect(screen.getByText('Нічого не знайдено.')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Скинути фільтри' }))
  expect(screen.getByRole('heading', { name: 'Пошук за змістом' })).toBeInTheDocument()
})

test('US-08: виконавець додає публікацію, порожня назва не проходить', async () => {
  vi.mocked(api.getUser).mockResolvedValue({ email: 'a@example.com', role: 'member' })
  vi.mocked(api.getPublications).mockResolvedValue([publication])
  vi.mocked(api.addPublication).mockResolvedValue()
  open('/publications/new')
  await userEvent.type(await screen.findByLabelText('Автори'), 'Автор А.')
  await userEvent.type(screen.getByLabelText('Дата публікації'), '2026-05-01')
  await userEvent.type(screen.getByLabelText('DOI'), 'https://doi.org/10.1000/xyz')
  await userEvent.click(screen.getByRole('button', { name: 'Зберегти' }))
  expect(screen.getByLabelText('Назва')).toHaveAccessibleDescription('Заповніть це поле.')
  expect(screen.getByLabelText('Автори')).toHaveValue('Автор А.')
  expect(api.addPublication).not.toHaveBeenCalled()

  await userEvent.type(screen.getByLabelText('Назва'), 'Пошук за змістом')
  await userEvent.click(screen.getByRole('button', { name: 'Зберегти' }))
  expect(await screen.findByText('Знайдено: 1')).toBeInTheDocument()
  expect(api.addPublication).toHaveBeenCalledWith(
    expect.objectContaining({ title: 'Пошук за змістом', doi: '10.1000/xyz', venue: null, indexing: 'none' }),
  )
})

test('US-11: без майбутніх заходів є лише розділ «Минулі»', async () => {
  vi.mocked(api.getEvents).mockResolvedValue([
    {
      id: 1,
      title_uk: 'Семінар 1',
      title_en: 'Seminar 1',
      kind: 'seminar',
      held_on: '2020-01-01',
      participants: 12,
      url: null,
    },
  ])
  open('/events')
  expect(await screen.findByRole('heading', { name: 'Минулі' })).toBeInTheDocument()
  expect(screen.queryByRole('heading', { name: 'Майбутні' })).not.toBeInTheDocument()
  expect(screen.getByText('Учасників: 12')).toBeInTheDocument()
})

test('US-09: план, факт і відсоток; без плану лише факт', async () => {
  vi.mocked(api.getWorkPackages).mockResolvedValue([])
  vi.mocked(api.getKpis).mockResolvedValue([
    { id: 1, title_uk: 'Статті', title_en: 'Articles', plan: 4, fact: 1 },
    { id: 2, title_uk: 'Візити', title_en: 'Visits', plan: null, fact: 7 },
  ])
  open('/kpis')
  const [articles, visits] = await screen.findAllByRole('listitem')
  expect(articles).toHaveTextContent('25 %')
  expect(articles).toHaveTextContent('Факт: 1 · План: 4')
  expect(visits).toHaveTextContent('Факт: 7')
  expect(visits).not.toHaveTextContent('%')
  expect(articles.querySelector('.bar div')).toHaveStyle({ width: '25%' })
})

test('US-09: у пакеті враховано лише виконані результати', async () => {
  const d = { title_uk: 'Р', title_en: 'R', due_on: '2026-03-01' }
  vi.mocked(api.getKpis).mockResolvedValue([])
  vi.mocked(api.getWorkPackages).mockResolvedValue([
    {
      code: 'WP1',
      title_uk: 'Аналіз',
      title_en: 'Analysis',
      starts_on: '2026-01-01',
      ends_on: '2026-06-30',
      deliverables: [
        { code: 'D1', status: 'done', ...d },
        { code: 'D2', status: 'planned', ...d },
        { code: 'D3', status: 'planned', ...d },
        { code: 'D4', status: 'in_progress', ...d },
      ],
    },
  ])
  open('/kpis')
  expect(await screen.findByRole('listitem')).toHaveTextContent('Факт: 1 · План: 4')
})

const seminar = {
  id: 1,
  title_uk: 'Семінар 1',
  title_en: 'Seminar 1',
  kind: 'seminar' as const,
  held_on: '2026-05-20',
  participants: null,
  url: null,
}

async function openSummary() {
  vi.mocked(api.getUser).mockResolvedValue({ email: 'a@example.com', role: 'manager' })
  vi.mocked(api.getPublications).mockResolvedValue([publication])
  vi.mocked(api.getEvents).mockResolvedValue([seminar])
  vi.mocked(api.getWorkPackages).mockResolvedValue([
    {
      code: 'WP1',
      title_uk: 'Аналіз',
      title_en: 'Analysis',
      starts_on: '2026-01-01',
      ends_on: '2026-06-30',
      deliverables: [
        { code: 'D1.1', title_uk: 'Огляд', title_en: 'Review', due_on: '2026-03-31', status: 'done' },
      ],
    },
  ])
  open('/summary')
  const from = await screen.findByLabelText('Від')
  return { from, to: screen.getByLabelText('До'), build: screen.getByRole('button', { name: 'Сформувати' }) }
}

test('US-20: керівник формує і друкує зведення, порожній період дає повідомлення', async () => {
  const { from, to, build } = await openSummary()
  await userEvent.click(build)
  expect(screen.getByRole('alert')).toHaveTextContent('Вкажіть обидві дати')
  await userEvent.type(from, '2026-01-01')
  await userEvent.type(to, '2026-06-30')
  await userEvent.click(build)
  expect(await screen.findByText(/Пошук за змістом/)).toBeInTheDocument()
  expect(screen.getByText(/Семінар 1/)).toBeInTheDocument()
  expect(screen.getByText('D1.1 Огляд')).toBeInTheDocument()
  const print = vi.spyOn(window, 'print').mockImplementation(() => {})
  await userEvent.click(screen.getByRole('button', { name: 'Друк або PDF' }))
  expect(print).toHaveBeenCalledOnce()
  await userEvent.clear(from)
  await userEvent.type(from, '2026-06-01')
  await userEvent.click(build)
  expect(await screen.findByText('За цей період даних немає.')).toBeInTheDocument()
})

test('зведення: доки дані завантажуються, другий запит не надсилається', async () => {
  const { from, to, build } = await openSummary()
  let finish: (list: (typeof publication)[]) => void = () => {}
  vi.mocked(api.getPublications).mockReturnValue(new Promise((resolve) => (finish = resolve)))
  await userEvent.type(from, '2026-01-01')
  await userEvent.type(to, '2026-06-30')
  await userEvent.click(build)
  expect(build).toBeDisabled()
  finish([publication])
  expect(await screen.findByText(/Пошук за змістом/)).toBeInTheDocument()
  expect(build).toBeEnabled()
})

test('US-20: виконавцю зведення недоступне', async () => {
  vi.mocked(api.getUser).mockResolvedValue({ email: 'a@example.com', role: 'member' })
  open('/summary')
  expect(await screen.findByText(/доступне керівнику/)).toBeInTheDocument()
})

test('US-10: файл є лише в поданого звіту', async () => {
  const report = { kind: 'interim' as const, file_url: 'https://example.com/r.pdf' }
  vi.mocked(api.getReports).mockResolvedValue([
    {
      id: 2,
      period_start: '2026-07-01',
      period_end: '2026-12-31',
      status: 'draft',
      submitted_on: null,
      ...report,
    },
    {
      id: 1,
      period_start: '2026-01-01',
      period_end: '2026-06-30',
      status: 'submitted',
      submitted_on: '2026-07-10',
      ...report,
    },
  ])
  open('/reports')
  expect(await screen.findByText('Подано 10.07.2026')).toBeInTheDocument()
  expect(screen.getByText('Готується')).toBeInTheDocument()
  const done = screen.getByRole('row', { name: /Подано/ })
  expect(done).toHaveTextContent('01.01.2026 — 30.06.2026')
  expect(within(done).getByRole('link', { name: 'PDF' })).toHaveAttribute('href', 'https://example.com/r.pdf')
  expect(within(screen.getByRole('row', { name: /Готується/ })).queryByRole('link')).toBeNull()
})

test('US-30: пошук у публікаціях і новинах', async () => {
  vi.mocked(api.getPublications).mockResolvedValue([publication])
  vi.mocked(api.getNews).mockResolvedValue([
    {
      id: 1,
      title_uk: 'Запуск пошуку',
      title_en: 'Launch',
      body_uk: 'Текст',
      body_en: 'Text',
      published_on: '2026-09-01',
    },
  ])
  open('/search')
  const input = await screen.findByLabelText(/Слово з назви/)
  await userEvent.type(input, 'пошук')
  expect(screen.getByText('Знайдено: 2')).toBeInTheDocument()
  expect(screen.getByText(/Пошук за змістом/)).toBeInTheDocument()
  expect(screen.getByText(/Запуск пошуку/)).toBeInTheDocument()
  await userEvent.type(input, 'xyz')
  expect(screen.getByText('Нічого не знайдено.')).toBeInTheDocument()
})

test('US-28: посилання «Перейти до вмісту» перше і не змінює сторінку', async () => {
  open('/login')
  await userEvent.tab()
  expect(screen.getByRole('link', { name: 'Перейти до вмісту' })).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  expect(screen.getByRole('main')).toHaveFocus()
  expect(screen.getByRole('heading', { name: 'Вхід' })).toBeInTheDocument()
})

test('US-28: назва вкладки відповідає сторінці й мові', async () => {
  open('/login')
  expect(document.title).toBe('Вхід — Science Reporting Portal')
  await userEvent.click(screen.getByRole('button', { name: 'EN' }))
  expect(document.title).toBe('Sign in — Science Reporting Portal')
  await userEvent.click(screen.getByRole('link', { name: 'Work packages' }))
  expect(document.title).toBe('Work packages — Science Reporting Portal')
})

test('US-28: фокус не губиться після помилки у формі та скидання фільтрів', async () => {
  vi.mocked(api.getUser).mockResolvedValue({ email: 'a@example.com', role: 'member' })
  vi.mocked(api.getPublications).mockResolvedValue([publication])
  const { unmount } = open('/publications/new')
  await userEvent.type(await screen.findByLabelText('Назва'), 'Назва{Enter}')
  expect(screen.getByLabelText('Автори')).toHaveFocus()
  unmount()
  open('/publications')
  await userEvent.selectOptions(await screen.findByLabelText('Індексація'), 'wos')
  await userEvent.click(screen.getByRole('button', { name: 'Скинути фільтри' }))
  expect(screen.getByLabelText('Рік')).toHaveFocus()
})

test('помилка бази не ламає сторінку', async () => {
  vi.mocked(api.getProject).mockRejectedValue(new Error('немає зв’язку'))
  open('/')
  expect(await screen.findByRole('alert')).toHaveTextContent('Не вдалося завантажити')
})

test('невідома адреса показує повідомлення і посилання на головну', () => {
  open('/nema')
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('не знайдено')
  expect(screen.getByRole('link', { name: 'На головну' })).toBeInTheDocument()
})
