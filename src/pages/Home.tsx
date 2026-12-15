import { getProject } from '../api'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'

export function Home() {
  const { t, pick, lang } = useI18n()
  return (
    <Load from={getProject}>
      {(p) =>
        p ? (
          <>
            <h1>{pick(p, 'title')}</h1>
            <p className="muted" lang={lang === 'uk' ? 'en' : 'uk'}>
              {lang === 'uk' ? p.title_en : p.title_uk}
            </p>
            <dl className="facts">
              <div>
                <dt>{t('number')}</dt>
                <dd>{p.number}</dd>
              </div>
              <div>
                <dt>{t('funder')}</dt>
                <dd>{pick(p, 'funder')}</dd>
              </div>
              <div>
                <dt>{t('program')}</dt>
                <dd>{pick(p, 'program')}</dd>
              </div>
              <div>
                <dt>{t('dates')}</dt>
                <dd>
                  {formatDate(p.starts_on)} — {formatDate(p.ends_on)}
                </dd>
              </div>
            </dl>
            <h2>{t('abstract')}</h2>
            <p>{pick(p, 'abstract')}</p>
            <h2>{t('goal')}</h2>
            <p>{pick(p, 'goal')}</p>
            <h2>{t('tasks')}</h2>
            <ol>
              {pick(p, 'tasks').map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </>
        ) : (
          <p>{t('noProject')}</p>
        )
      }
    </Load>
  )
}
