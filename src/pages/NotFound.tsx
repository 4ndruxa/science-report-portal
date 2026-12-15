import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <>
      <h1>Сторінку не знайдено</h1>
      <Link to="/">На головну</Link>
    </>
  )
}
