import { getNews } from '../api'
import { formatDate } from '../format'
import { Load } from '../Load'

export function News() {
  return (
    <>
      <h1>Новини</h1>
      <Load from={getNews}>
        {(news) =>
          news.length ? (
            news.map((n) => (
              <article key={n.id}>
                <h2>{n.title_uk}</h2>
                <time className="muted" dateTime={n.published_on}>
                  {formatDate(n.published_on)}
                </time>
                <p>{n.body_uk}</p>
              </article>
            ))
          ) : (
            <p>Новин поки немає.</p>
          )
        }
      </Load>
    </>
  )
}
