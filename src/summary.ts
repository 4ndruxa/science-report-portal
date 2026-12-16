import type { Deliverable, ProjectEvent, Publication, WorkPackage } from './types'

export interface Period {
  from: string
  to: string
}

export interface Summary {
  publications: Publication[]
  events: ProjectEvent[]
  deliverables: Deliverable[]
}

export const isPeriod = ({ from, to }: Period) => from !== '' && to !== '' && from <= to

/** Обидві межі періоду включно. Результати — лише виконані, за плановим терміном: дати виконання в базі немає */
export function summarize(
  { from, to }: Period,
  data: { publications: Publication[]; events: ProjectEvent[]; packages: WorkPackage[] },
): Summary {
  const within = (date: string) => date >= from && date <= to
  return {
    publications: data.publications.filter((p) => within(p.published_on)),
    events: data.events.filter((e) => within(e.held_on)),
    deliverables: data.packages
      .flatMap((wp) => wp.deliverables)
      .filter((d) => d.status === 'done' && within(d.due_on)),
  }
}
