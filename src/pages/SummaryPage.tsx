import { useState, type FormEvent } from 'react'
import { getEvents, getPublications, getWorkPackages } from '../api'
import { useAuth } from '../auth'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { isPeriod, summarize, type Period, type Summary } from '../summary'

export function SummaryPage() {
  const { t } = useI18n()
  const { user } = useAuth()
  const [problem, setProblem] = useState<'badPeriod' | 'loadFailed' | null>(null)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<{ period: Period; summary: Summary } | null>(null)

  if (user?.role !== 'admin' && user?.role !== 'manager')
    return (
      <>
        <h1>{t('summary')}</h1>
        <p>{t('managersOnly')}</p>
      </>
    )

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const period = { from: String(form.get('from')), to: String(form.get('to')) }
    setResult(null)
    if (!isPeriod(period)) return setProblem('badPeriod')
    setProblem(null)
    setBusy(true)
    try {
      const [publications, events, packages] = await Promise.all([
        getPublications(),
        getEvents(),
        getWorkPackages(),
      ])
      setResult({ period, summary: summarize(period, { publications, events, packages }) })
    } catch {
      setProblem('loadFailed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <h1>{t('summary')}</h1>
      <form className="filters no-print" onSubmit={submit} noValidate>
        <label>
          {t('from')}
          <input type="date" name="from" />
        </label>
        <label>
          {t('to')}
          <input type="date" name="to" />
        </label>
        <button type="submit" disabled={busy}>
          {t('build')}
        </button>
      </form>
      {problem && <p role="alert">{t(problem)}</p>}
      {result && <Result {...result} />}
    </>
  )
}

function Result({ period, summary }: { period: Period; summary: Summary }) {
  const { t, pick } = useI18n()
  const sections = [
    {
      title: t('publications'),
      items: summary.publications.map((p) => `${p.authors}. ${p.title}. ${formatDate(p.published_on)}`),
    },
    {
      title: t('events'),
      items: summary.events.map((e) => `${pick(e, 'title')}. ${t(e.kind)}, ${formatDate(e.held_on)}`),
    },
    { title: t('completed'), items: summary.deliverables.map((d) => `${d.code} ${pick(d, 'title')}`) },
  ].filter((s) => s.items.length)

  if (!sections.length) return <p role="status">{t('noData')}</p>
  return (
    <>
      <p>
        {formatDate(period.from)} — {formatDate(period.to)}
      </p>
      {sections.map((s) => (
        <section key={s.title}>
          <h2>
            {s.title}: {s.items.length}
          </h2>
          <ul>
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <button className="no-print" onClick={() => window.print()}>
        {t('print')}
      </button>
    </>
  )
}
