import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { getUser, signIn } from '../api'
import { useAuth } from '../auth'
import { useI18n } from '../i18n'

export function Login() {
  const { user, refresh } = useAuth()
  const { t } = useI18n()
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
      await getUser() // якщо профіль недоступний, покажемо помилку, а не порожню форму
      await refresh()
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <h1>{t('signInTitle')}</h1>
      <form className="form" onSubmit={submit}>
        <label>
          {t('email')}
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label>
          {t('password')}
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
        {failed && <p role="alert">{t('signInFailed')}</p>}
        <button type="submit" disabled={busy}>
          {t('login')}
        </button>
      </form>
    </>
  )
}
