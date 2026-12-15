import { useEffect, useState, type ReactNode } from 'react'

interface Props<T> {
  /** Функція має бути сталою (оголошеною поза компонентом), інакше запит повторюватиметься */
  from: () => Promise<T>
  children: (data: T) => ReactNode
}

/** Завантажує дані та показує стан очікування або помилки */
export function Load<T>({ from, children }: Props<T>) {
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

  if (state.failed) return <p role="alert">Не вдалося завантажити дані. Оновіть сторінку трохи пізніше.</p>
  if (state.data === undefined) return <p role="status">Завантаження…</p>
  return children(state.data)
}
