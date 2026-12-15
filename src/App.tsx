import { NavLink, Route, Routes } from 'react-router-dom'
import { AuthProvider, RequireUser, useAuth } from './auth'
import { Cabinet } from './pages/Cabinet'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { News } from './pages/News'
import { NotFound } from './pages/NotFound'
import { Team } from './pages/Team'

function AccountLink() {
  const { user } = useAuth()
  return user ? <NavLink to="/cabinet">Кабінет</NavLink> : <NavLink to="/login">Увійти</NavLink>
}

export function App() {
  return (
    <AuthProvider>
      <header className="site-header">
        <span className="brand">Science Reporting Portal</span>
        <nav aria-label="Головне меню">
          <NavLink to="/">Про проєкт</NavLink>
          <NavLink to="/team">Команда</NavLink>
          <NavLink to="/news">Новини</NavLink>
          <AccountLink />
        </nav>
      </header>
      <main>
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>Навчальний проєкт. Дані наукового проєкту умовні.</footer>
    </AuthProvider>
  )
}
