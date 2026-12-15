import type { Deliverable, DeliverableStatus } from './types'

/** Поточна дата за місцевим часом у вигляді YYYY-MM-DD */
export const today = (now = new Date()) =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')

/** Прострочено: термін минув, а результат не виконано. У день терміну — ще ні */
export const isOverdue = (d: Pick<Deliverable, 'due_on' | 'status'>, on: string) =>
  d.status !== 'done' && d.due_on < on

/** Стан пакета за станом його результатів */
export function packageStatus(deliverables: Pick<Deliverable, 'status'>[]): DeliverableStatus {
  if (deliverables.length && deliverables.every((d) => d.status === 'done')) return 'done'
  return deliverables.some((d) => d.status !== 'planned') ? 'in_progress' : 'planned'
}
