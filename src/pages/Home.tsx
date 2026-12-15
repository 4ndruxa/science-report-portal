import { getProject } from '../api'
import { formatDate } from '../format'
import { Load } from '../Load'

export function Home() {
  return (
    <Load from={getProject}>
      {(p) =>
        p ? (
          <>
            <h1>{p.title_uk}</h1>
            <p className="muted" lang="en">
              {p.title_en}
            </p>
            <dl className="facts">
              <div>
                <dt>Номер</dt>
                <dd>{p.number}</dd>
              </div>
              <div>
                <dt>Грантодавець</dt>
                <dd>{p.funder_uk}</dd>
              </div>
              <div>
                <dt>Програма</dt>
                <dd>{p.program_uk}</dd>
              </div>
              <div>
                <dt>Терміни</dt>
                <dd>
                  {formatDate(p.starts_on)} — {formatDate(p.ends_on)}
                </dd>
              </div>
            </dl>
            <h2>Анотація</h2>
            <p>{p.abstract_uk}</p>
            <h2>Мета</h2>
            <p>{p.goal_uk}</p>
            <h2>Завдання</h2>
            <ol>
              {p.tasks_uk.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ol>
          </>
        ) : (
          <p>Паспорт проєкту ще не заповнено.</p>
        )
      }
    </Load>
  )
}
