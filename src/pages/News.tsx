import { getNews } from '../api'
import { formatDate } from '../format'
import { useI18n } from '../i18n'
import { Load } from '../Load'

export function News() {
  const { t, pick } = useI18n()
  return (
    <>
      <h1>{t('news')}</h1>
      <Load from={getNews}>
        {(news) =>
          news.length ? (
            news.map((n) => (
              <article key={n.id}>
                <h2>{pick(n, 'title')}</h2>
                <time className="muted" dateTime={n.published_on}>
                  {formatDate(n.published_on)}
                </time>
                <p>{pick(n, 'body')}</p>
              </article>
            ))
          ) : (
            <p>{t('noNews')}</p>
          )
        }
      </Load>
    </>
  )
}
