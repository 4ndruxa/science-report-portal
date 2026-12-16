import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'uk' | 'en'

const TEXT = {
  home: ['Про проєкт', 'About'],
  team: ['Команда', 'Team'],
  news: ['Новини', 'News'],
  login: ['Увійти', 'Sign in'],
  cabinet: ['Кабінет', 'Account'],
  skip: ['Перейти до вмісту', 'Skip to content'],
  menu: ['Головне меню', 'Main menu'],
  language: ['Мова', 'Language'],
  footer: [
    'Навчальний проєкт. Дані наукового проєкту умовні.',
    'Student project. The research project data is fictional.',
  ],
  loading: ['Завантаження…', 'Loading…'],
  loadFailed: [
    'Не вдалося завантажити дані. Оновіть сторінку трохи пізніше.',
    'Could not load the data. Please refresh the page later.',
  ],
  notFound: ['Сторінку не знайдено', 'Page not found'],
  toHome: ['На головну', 'Go to the home page'],
  number: ['Номер', 'Number'],
  funder: ['Грантодавець', 'Funder'],
  program: ['Програма', 'Programme'],
  dates: ['Терміни', 'Dates'],
  abstract: ['Анотація', 'Abstract'],
  goal: ['Мета', 'Goal'],
  tasks: ['Завдання', 'Objectives'],
  noProject: ['Паспорт проєкту ще не заповнено.', 'The project profile is not filled in yet.'],
  noTeam: ['Учасників ще не додано.', 'No team members yet.'],
  noNews: ['Новин поки немає.', 'No news yet.'],
  signInTitle: ['Вхід', 'Sign in'],
  email: ['Пошта', 'Email'],
  password: ['Пароль', 'Password'],
  signInFailed: [
    'Не вдалося увійти. Перевірте пошту й пароль.',
    'Could not sign in. Check your email and password.',
  ],
  signOut: ['Вийти', 'Sign out'],
  role: ['Роль', 'Role'],
  noRole: [
    'Роль ще не призначено. Зверніться до адміністратора.',
    'No role assigned yet. Contact the administrator.',
  ],
  admin: ['Адміністратор', 'Administrator'],
  manager: ['Керівник', 'Manager'],
  member: ['Виконавець', 'Researcher'],
  admin_can: [
    'Може призначати ролі та змінювати всі дані проєкту.',
    'Can assign roles and edit all project data.',
  ],
  manager_can: ['Може змінювати всі дані проєкту.', 'Can edit all project data.'],
  member_can: ['Може додавати публікації та змінювати свої.', 'Can add publications and edit their own.'],
  packages: ['Робочі пакети', 'Work packages'],
  noPackages: ['Робочих пакетів ще немає.', 'No work packages yet.'],
  planned: ['Заплановано', 'Planned'],
  in_progress: ['В роботі', 'In progress'],
  done: ['Виконано', 'Done'],
  overdue: ['Прострочено', 'Overdue'],
  result: ['Результат', 'Deliverable'],
  due: ['Термін', 'Due'],
  status: ['Статус', 'Status'],
  publications: ['Публікації', 'Publications'],
  year: ['Рік', 'Year'],
  indexing: ['Індексація', 'Indexing'],
  all: ['Усі', 'All'],
  found: ['Знайдено', 'Found'],
  nothingFound: ['Нічого не знайдено.', 'Nothing found.'],
  resetFilters: ['Скинути фільтри', 'Reset filters'],
  article: ['Стаття', 'Article'],
  thesis: ['Тези', 'Conference abstract'],
  monograph: ['Монографія', 'Monograph'],
  scopus: ['Scopus', 'Scopus'],
  wos: ['Web of Science', 'Web of Science'],
  professional: ['Фахове видання', 'National professional journal'],
  none: ['Без індексації', 'Not indexed'],
  addPublication: ['Додати публікацію', 'Add a publication'],
  title: ['Назва', 'Title'],
  authors: ['Автори', 'Authors'],
  venue: ['Видання', 'Venue'],
  publishedOn: ['Дата публікації', 'Publication date'],
  kind: ['Тип', 'Type'],
  required: ['Заповніть це поле.', 'Fill in this field.'],
  badDoi: ['DOI має вигляд 10.1000/xyz123.', 'A DOI looks like 10.1000/xyz123.'],
  badDate: ['Вкажіть дату від 1990 до 2100 року.', 'Enter a date between 1990 and 2100.'],
  save: ['Зберегти', 'Save'],
  cancel: ['Скасувати', 'Cancel'],
  saveFailed: [
    'Не вдалося зберегти. Введені дані залишилися у формі.',
    'Could not save. Your input is still in the form.',
  ],
  noRights: [
    'Додавати публікації можуть користувачі з роллю.',
    'Only users with a role can add publications.',
  ],
  events: ['Заходи', 'Events'],
  upcoming: ['Майбутні', 'Upcoming'],
  past: ['Минулі', 'Past'],
  noEvents: ['Заходів ще немає.', 'No events yet.'],
  conference: ['Конференція', 'Conference'],
  seminar: ['Семінар', 'Seminar'],
  workshop: ['Воркшоп', 'Workshop'],
  participants: ['Учасників', 'Participants'],
  materials: ['Матеріали', 'Materials'],
  kpis: ['Показники', 'Indicators'],
  noKpis: ['Показників ще немає.', 'No indicators yet.'],
  fact: ['Факт', 'Actual'],
  plan: ['План', 'Planned'],
  byPackage: ['Виконання результатів за робочими пакетами', 'Deliverables completed by work package'],
  summary: ['Зведення за період', 'Summary for a period'],
  from: ['Від', 'From'],
  to: ['До', 'To'],
  build: ['Сформувати', 'Build'],
  badPeriod: [
    'Вкажіть обидві дати; початок не пізніше завершення.',
    'Enter both dates; the start must not be after the end.',
  ],
  noData: ['За цей період даних немає.', 'No data for this period.'],
  completed: ['Виконані результати (за плановим терміном)', 'Completed deliverables (by due date)'],
  print: ['Друк або PDF', 'Print or PDF'],
  managersOnly: [
    'Зведення доступне керівнику та адміністратору.',
    'The summary is available to managers and administrators.',
  ],
  reports: ['Звіти', 'Reports'],
  noReports: ['Звітів ще немає.', 'No reports yet.'],
  period: ['Період', 'Period'],
  file: ['Файл', 'File'],
  interim: ['Проміжний', 'Interim'],
  final: ['Заключний', 'Final'],
  draft: ['Готується', 'In preparation'],
  submitted: ['Подано', 'Submitted'],
  search: ['Пошук', 'Search'],
  searchLabel: ['Слово з назви, тексту або автор', 'A word from the title or text, or an author'],
} satisfies Record<string, [string, string]>

export type TextKey = keyof typeof TEXT

export const translate = (lang: Lang, key: TextKey) => TEXT[key][lang === 'uk' ? 0 : 1]

interface I18n {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TextKey) => string
  /** Значення поля потрібною мовою: pick(row, 'title') → row.title_uk або row.title_en */
  pick: <K extends string, R extends Record<`${K}_${Lang}`, unknown>>(row: R, field: K) => R[`${K}_${Lang}`]
}

const make = (lang: Lang, setLang: I18n['setLang']): I18n => ({
  lang,
  setLang,
  t: (key) => translate(lang, key),
  pick: (row, field) => row[`${field}_${lang}`],
})

const I18nContext = createContext<I18n>(make('uk', () => {}))

export const useI18n = () => useContext(I18nContext)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') === 'en' ? 'en' : 'uk'))
  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])
  return <I18nContext.Provider value={make(lang, setLang)}>{children}</I18nContext.Provider>
}

export function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="langs" role="group" aria-label={t('language')}>
      <button aria-pressed={lang === 'uk'} onClick={() => setLang('uk')}>
        UA
      </button>
      <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        EN
      </button>
    </div>
  )
}
