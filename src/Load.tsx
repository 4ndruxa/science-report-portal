import { useEffect, useState, type ReactNode } from 'react'
import { useI18n } from './i18n'

interface Props<T> {
  /** Функція має бути сталою (оголошеною поза компонентом), інакше запит повторюватиметься */
  from: () => Promise<T>
  children: (data: T) => ReactNode
}

/** Завантажує дані та показує стан очікування або помилки */
export function Load<T>({ from, children }: Props<T>) {
  const { t } = useI18n()
  const [state, setState] = useState<{ data?: T; failed?: boolean }>({})

  useEffect(() => {
    let active = true
    from().then(
      (data) => active && setState({ data }),
      () => active && setState({ failed: true }),
    )
    return () => {
      active = false
    }
  }, [from])

  if (state.failed) return <p role="alert">{t('loadFailed')}</p>
  if (state.data === undefined) return <p role="status">{t('loading')}</p>
  return children(state.data)
}
