import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { signIn } from '../api'
import { useAuth } from '../auth'

export function Login() {
  const { user, refresh } = useAuth()
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/cabinet" replace />

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setFailed(false)
    try {
      await signIn(String(form.get('email')), String(form.get('password')))
      await refresh()
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <h1>Вхід</h1>
      <form className="form" onSubmit={submit}>
        <label>
          Пошта
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          Пароль
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {failed && <p role="alert">Не вдалося увійти. Перевірте пошту й пароль.</p>}
        <button disabled={busy}>Увійти</button>
      </form>
    </>
  )
}
