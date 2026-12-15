import { NavLink, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { News } from './pages/News'
import { NotFound } from './pages/NotFound'
import { Team } from './pages/Team'

export function App() {
  return (
    <>
      <header className="site-header">
        <span className="brand">Science Reporting Portal</span>
        <nav aria-label="Головне меню">
          <NavLink to="/">Про проєкт</NavLink>
          <NavLink to="/team">Команда</NavLink>
          <NavLink to="/news">Новини</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/news" element={<News />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>Навчальний проєкт. Дані наукового проєкту умовні.</footer>
    </>
  )
}
