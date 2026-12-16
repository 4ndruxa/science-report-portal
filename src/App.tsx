import { useEffect, useRef } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, RequireUser, useAuth } from './auth'
import { I18nProvider, LangSwitch, useI18n, type TextKey } from './i18n'
import { Cabinet } from './pages/Cabinet'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { News } from './pages/News'
import { Packages } from './pages/Packages'
import { Publications } from './pages/Publications'
import { NewPublicationPage } from './pages/NewPublicationPage'
import { Events } from './pages/Events'
import { Kpis } from './pages/Kpis'
import { SummaryPage } from './pages/SummaryPage'
import { Reports } from './pages/Reports'
import { Search } from './pages/Search'
import { NotFound } from './pages/NotFound'
import { Team } from './pages/Team'

const SITE = 'Science Reporting Portal'

const TITLES: Record<string, TextKey> = {
  '/': 'home',
  '/team': 'team',
  '/packages': 'packages',
  '/publications': 'publications',
  '/publications/new': 'addPublication',
  '/events': 'events',
  '/kpis': 'kpis',
  '/summary': 'summary',
  '/reports': 'reports',
  '/news': 'news',
  '/search': 'search',
  '/login': 'signInTitle',
  '/cabinet': 'cabinet',
}

function AccountLink() {
  const { t } = useI18n()
  const { user } = useAuth()
  return user ? <NavLink to="/cabinet">{t('cabinet')}</NavLink> : <NavLink to="/login">{t('login')}</NavLink>
}

export function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </I18nProvider>
  )
}

function Layout() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const title = t(TITLES[pathname] ?? 'notFound')
  useEffect(() => {
    document.title = `${title} — ${SITE}`
  }, [title])
  return (
    <>
      <header className="site-header">
        {/* Адреса після # належить маршрутизатору, тому замість href="#main" фокус переносимо самі */}
        <Link
          className="skip"
          to={pathname}
          onClick={(event) => {
            event.preventDefault()
            main.current?.focus()
          }}
        >
          {t('skip')}
        </Link>
        <span className="brand">{SITE}</span>
        <nav aria-label={t('menu')}>
          <NavLink to="/">{t('home')}</NavLink>
          <NavLink to="/team">{t('team')}</NavLink>
          <NavLink to="/packages">{t('packages')}</NavLink>
          <NavLink to="/publications">{t('publications')}</NavLink>
          <NavLink to="/events">{t('events')}</NavLink>
          <NavLink to="/kpis">{t('kpis')}</NavLink>
          <NavLink to="/reports">{t('reports')}</NavLink>
          <NavLink to="/news">{t('news')}</NavLink>
          <NavLink to="/search">{t('search')}</NavLink>
          <AccountLink />
        </nav>
        <LangSwitch />
      </header>
      <main ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/news" element={<News />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/cabinet"
            element={
              <RequireUser>
                <Cabinet />
              </RequireUser>
            }
          />
          <Route path="/packages" element={<Packages />} />
          <Route path="/publications" element={<Publications />} />
          <Route
            path="/publications/new"
            element={
              <RequireUser>
                <NewPublicationPage />
              </RequireUser>
            }
          />
          <Route path="/events" element={<Events />} />
          <Route path="/kpis" element={<Kpis />} />
          <Route
            path="/summary"
            element={
              <RequireUser>
                <SummaryPage />
              </RequireUser>
            }
          />
          <Route path="/reports" element={<Reports />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>{t('footer')}</footer>
    </>
  )
}
