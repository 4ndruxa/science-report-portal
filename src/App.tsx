import { NavLink, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

export function App() {
  return (
    <>
      <header className="site-header">
        <span className="brand">Science Reporting Portal</span>
        <nav aria-label="Головне меню">
          <NavLink to="/">Про проєкт</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>Навчальний проєкт. Дані наукового проєкту умовні.</footer>
    </>
  )
}
