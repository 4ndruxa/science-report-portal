import { getTeam } from '../api'
import { Load } from '../Load'

export function Team() {
  return (
    <>
      <h1>Команда</h1>
      <Load from={getTeam}>
        {(team) =>
          team.length ? (
            <ul className="cards">
              {team.map((m) => (
                <li className="card" key={m.id}>
                  <h2>{m.name_uk}</h2>
                  <p>{m.role_uk}</p>
                  <p className="muted">{m.affiliation_uk}</p>
                  {m.orcid && (
                    <p>
                      ORCID: <a href={`https://orcid.org/${m.orcid}`}>{m.orcid}</a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>Учасників ще не додано.</p>
          )
        }
      </Load>
    </>
  )
}
