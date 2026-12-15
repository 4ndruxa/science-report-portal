import { getEvents } from '../api'
import { splitEvents } from '../events'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'
import { today } from '../status'
import type { ProjectEvent } from '../types'

export function Events() {
  const { t } = useI18n()
  return (
    <>
      <h1>{t('events')}</h1>
      <Load from={getEvents}>
        {(events) => {
          if (!events.length) return <p>{t('noEvents')}</p>
          const { upcoming, past } = splitEvents(events, today())
          return (
            <>
              <EventList title={t('upcoming')} events={upcoming} />
              <EventList title={t('past')} events={past} />
            </>
          )
        }}
      </Load>
    </>
  )
}

function EventList({ title, events }: { title: string; events: ProjectEvent[] }) {
  const { t, pick } = useI18n()
  if (!events.length) return null
  return (
    <section>
      <h2>{title}</h2>
      <ul className="cards">
        {events.map((e) => (
          <li className="card" key={e.id}>
            <h3>{pick(e, 'title')}</h3>
            <p className="muted">
              {formatDate(e.held_on)} · {t(e.kind)}
            </p>
            {e.participants !== null && (
              <p>
                {t('participants')}: {e.participants}
              </p>
            )}
            {e.url && <a href={e.url}>{t('materials')}</a>}
          </li>
        ))}
      </ul>
    </section>
  )
}
