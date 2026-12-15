import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { getUser } from './api'
import { useI18n } from './i18n'
import type { User } from './types'

interface Auth {
  /** undefined — ще перевіряємо сеанс */
  user: User | null | undefined
  refresh: () => Promise<void>
}

const AuthContext = createContext<Auth>({ user: undefined, refresh: async () => {} })

export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const refresh = useCallback(async () => setUser(await getUser().catch(() => null)), [])
  useEffect(() => {
    void refresh()
  }, [refresh])
  return <AuthContext.Provider value={{ user, refresh }}>{children}</AuthContext.Provider>
}

/** Лише для зручності: дані захищають політики бази, а не ця перевірка */
export function RequireUser({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const { t } = useI18n()
  if (user === undefined) return <p role="status">{t('loading')}</p>
  return user ? children : <Navigate to="/login" replace />
}
