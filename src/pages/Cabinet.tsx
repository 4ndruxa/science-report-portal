import { signOut } from '../api'
import { useAuth } from '../auth'
import type { Role } from '../types'

const ROLE: Record<Role, { name: string; can: string }> = {
  admin: { name: 'Адміністратор', can: 'призначати ролі та змінювати всі дані проєкту' },
  manager: { name: 'Керівник', can: 'змінювати всі дані проєкту' },
  member: { name: 'Виконавець', can: 'додавати публікації та змінювати свої' },
}

export function Cabinet() {
  const { user, refresh } = useAuth()
  if (!user) return null
  return (
    <>
      <h1>Кабінет</h1>
      <p>{user.email}</p>
      {user.role ? (
        <p>
          Роль: <strong>{ROLE[user.role].name}</strong>. Ви можете {ROLE[user.role].can}.
        </p>
      ) : (
        <p>Роль ще не призначено. Зверніться до адміністратора.</p>
      )}
      <button onClick={() => void signOut().then(refresh)}>Вийти</button>
    </>
  )
}
