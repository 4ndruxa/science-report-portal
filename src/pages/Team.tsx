import { getTeam } from '../api'
import { useI18n } from '../i18n'
import { Load } from '../Load'

export function Team() {
  const { t, pick } = useI18n()
  return (
    <>
      <h1>{t('team')}</h1>
      <Load from={getTeam}>
        {(team) =>
          team.length ? (
            <ul className="cards">
              {team.map((m) => (
                <li className="card" key={m.id}>
                  <h2>{pick(m, 'name')}</h2>
                  <p>{pick(m, 'role')}</p>
                  <p className="muted">{pick(m, 'affiliation')}</p>
                  {m.orcid && (
                    <p>
                      ORCID: <a href={`https://orcid.org/${m.orcid}`}>{m.orcid}</a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>{t('noTeam')}</p>
          )
        }
      </Load>
    </>
  )
}
