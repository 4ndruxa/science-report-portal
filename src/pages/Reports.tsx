import { getReports } from '../api'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'

export function Reports() {
  const { t } = useI18n()
  return (
    <>
      <h1>{t('reports')}</h1>
      <Load from={getReports}>
        {(reports) =>
          reports.length ? (
            <table>
              <thead>
                <tr>
                  <th>{t('period')}</th>
                  <th>{t('kind')}</th>
                  <th>{t('status')}</th>
                  <th>{t('file')}</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td>
                      {formatDate(r.period_start)} — {formatDate(r.period_end)}
                    </td>
                    <td>{t(r.kind)}</td>
                    <td>
                      {t(r.status)}
                      {r.submitted_on && ` ${formatDate(r.submitted_on)}`}
                    </td>
                    <td>{r.status === 'submitted' && r.file_url ? <a href={r.file_url}>PDF</a> : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>{t('noReports')}</p>
          )
        }
      </Load>
    </>
  )
}
