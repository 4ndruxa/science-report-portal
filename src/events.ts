import type { ProjectEvent } from './types'

/** Майбутні — від найближчого, минулі — від останнього. Сьогоднішній захід ще майбутній */
export function splitEvents(events: ProjectEvent[], on: string) {
  const sorted = [...events].sort((a, b) => a.held_on.localeCompare(b.held_on))
  return {
    upcoming: sorted.filter((e) => e.held_on >= on),
    past: sorted.filter((e) => e.held_on < on).reverse(),
  }
}
