import { getKpis, getWorkPackages } from '../api'
import { useI18n } from '../i18n'
import { kpiPercent } from '../kpi'
import { Load } from '../Load'

export function Kpis() {
  const { t, pick } = useI18n()
  return (
    <>
      <h1>{t('kpis')}</h1>
      <Load from={getKpis}>
        {(kpis) =>
          kpis.length ? (
            <ul className="cards">
              {kpis.map((k) => (
                <Indicator key={k.id} heading="h2" title={pick(k, 'title')} plan={k.plan} fact={k.fact} />
              ))}
            </ul>
          ) : (
            <p>{t('noKpis')}</p>
          )
        }
      </Load>
      <h2>{t('byPackage')}</h2>
      <Load from={getWorkPackages}>
        {(packages) => (
          <ul className="cards">
            {packages.map((wp) => (
              <Indicator
                key={wp.code}
                heading="h3"
                title={`${wp.code}. ${pick(wp, 'title')}`}
                plan={wp.deliverables.length}
                fact={wp.deliverables.filter((d) => d.status === 'done').length}
              />
            ))}
          </ul>
        )}
      </Load>
    </>
  )
}

interface IndicatorProps {
  heading: 'h2' | 'h3'
  title: string
  plan: number | null
  fact: number
}

function Indicator({ heading: Heading, title, plan, fact }: IndicatorProps) {
  const { t } = useI18n()
  const percent = kpiPercent({ plan, fact })
  return (
    <li className="card">
      <Heading>{title}</Heading>
      {percent !== null && (
        <>
          <strong>{percent} %</strong>
          {/* Число поруч, тому для програм екранного читання смуга зайва */}
          <div className="bar" aria-hidden="true">
            <div style={{ width: `${Math.min(percent, 100)}%` }} />
          </div>
        </>
      )}
      <p>
        {t('fact')}: {fact}
        {percent !== null && ` · ${t('plan')}: ${plan}`}
      </p>
    </li>
  )
}
