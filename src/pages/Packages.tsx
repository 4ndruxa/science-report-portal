import { getWorkPackages } from '../api'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'
import { isOverdue, packageStatus, today } from '../status'

export function Packages() {
  const { t, pick } = useI18n()
  const now = today()
  return (
    <>
      <h1>{t('packages')}</h1>
      <Load from={getWorkPackages}>
        {(packages) =>
          packages.length ? (
            packages.map((wp) => (
              <section className="card package" key={wp.code}>
                <h2>
                  {wp.code}. {pick(wp, 'title')}
                </h2>
                <p className="muted">
                  {formatDate(wp.starts_on)} — {formatDate(wp.ends_on)} · {t(packageStatus(wp.deliverables))}
                </p>
                <table>
                  <thead>
                    <tr>
                      <th>{t('result')}</th>
                      <th>{t('due')}</th>
                      <th>{t('status')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wp.deliverables.map((d) => (
                      <tr key={d.code}>
                        <td>
                          {d.code} {pick(d, 'title')}
                        </td>
                        <td>{formatDate(d.due_on)}</td>
                        <td>
                          {isOverdue(d, now) ? <strong className="warn">{t('overdue')}</strong> : t(d.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))
          ) : (
            <p>{t('noPackages')}</p>
          )
        }
      </Load>
    </>
  )
}
