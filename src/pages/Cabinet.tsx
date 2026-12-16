import { Link } from 'react-router-dom'
import { signOut } from '../api'
import { useAuth } from '../auth'
import { useI18n } from '../i18n'

export function Cabinet() {
  const { user, refresh } = useAuth()
  const { t } = useI18n()
  if (!user) return null
  return (
    <>
      <h1>{t('cabinet')}</h1>
      <p>{user.email}</p>
      {user.role ? (
        <p>
          {t('role')}: <strong>{t(user.role)}</strong>. {t(`${user.role}_can`)}
        </p>
      ) : (
        <p>{t('noRole')}</p>
      )}
      {(user.role === 'admin' || user.role === 'manager') && (
        <p>
          <Link to="/summary">{t('summary')}</Link>
        </p>
      )}
      <button onClick={() => void signOut().then(refresh)}>{t('signOut')}</button>
    </>
  )
}
