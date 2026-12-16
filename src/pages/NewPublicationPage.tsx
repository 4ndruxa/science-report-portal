import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { addPublication } from '../api'
import { useAuth } from '../auth'
import { useI18n, type TextKey } from '../i18n'
import { cleanDoi, isDoi } from '../publications'
import type { Indexing, NewPublication, PublicationKind } from '../types'
import { INDEXING } from './Publications'

const KINDS: PublicationKind[] = ['article', 'thesis', 'monograph']

type Errors = Partial<Record<keyof NewPublication, TextKey>>

function validate(p: NewPublication): Errors {
  const errors: Errors = {}
  if (!p.title) errors.title = 'required'
  if (!p.authors) errors.authors = 'required'
  if (!(p.published_on >= '1990-01-01' && p.published_on <= '2100-12-31')) errors.published_on = 'badDate'
  if (p.doi && !isDoi(p.doi)) errors.doi = 'badDoi'
  return errors
}

export function NewPublicationPage() {
  const { t } = useI18n()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Errors>({})
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)
  const form = useRef<HTMLFormElement>(null)

  // Після невдалої перевірки фокус іде на перше хибне поле, і програма екранного читання озвучує помилку
  useEffect(() => {
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (name: string) => String(form.get(name) ?? '').trim()
    const publication: NewPublication = {
      title: value('title'),
      authors: value('authors'),
      venue: value('venue') || null,
      published_on: value('published_on'),
      doi: cleanDoi(value('doi')) || null,
      kind: value('kind') as PublicationKind,
      indexing: value('indexing') as Indexing,
    }
    const found = validate(publication)
    setErrors(found)
    setFailed(false)
    if (Object.keys(found).length) return
    setBusy(true)
    try {
      await addPublication(publication)
      navigate('/publications')
    } catch {
      setFailed(true)
      setBusy(false)
    }
  }

  const field = (name: keyof NewPublication, label: TextKey, input: (props: object) => ReactNode) => {
    const error = errors[name]
    return (
      <div className="field">
        <label htmlFor={name}>{t(label)}</label>
        {input({ id: name, name, 'aria-invalid': !!error, 'aria-describedby': error && `${name}-error` })}
        {error && (
          <span className="warn" id={`${name}-error`}>
            {t(error)}
          </span>
        )}
      </div>
    )
  }

  return (
    <>
      <h1>{t('addPublication')}</h1>
      {user?.role ? (
        <form className="form" ref={form} onSubmit={submit} noValidate>
          {field('title', 'title', (p) => (
            <input {...p} />
          ))}
          {field('authors', 'authors', (p) => (
            <input {...p} />
          ))}
          {field('venue', 'venue', (p) => (
            <input {...p} />
          ))}
          {field('published_on', 'publishedOn', (p) => (
            <input {...p} type="date" />
          ))}
          <div className="field">
            <label htmlFor="doi">DOI</label>
            <input
              id="doi"
              name="doi"
              aria-invalid={!!errors.doi}
              aria-describedby={errors.doi && 'doi-error'}
            />
            {errors.doi && (
              <span className="warn" id="doi-error">
                {t(errors.doi)}
              </span>
            )}
          </div>
          {field('kind', 'kind', (p) => (
            <select {...p}>
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {t(k)}
                </option>
              ))}
            </select>
          ))}
          {field('indexing', 'indexing', (p) => (
            <select {...p} defaultValue="none">
              {INDEXING.map((i) => (
                <option key={i} value={i}>
                  {t(i)}
                </option>
              ))}
            </select>
          ))}
          {failed && <p role="alert">{t('saveFailed')}</p>}
          <button type="submit" disabled={busy}>
            {t('save')}
          </button>
          <Link to="/publications">{t('cancel')}</Link>
        </form>
      ) : (
        <p>{t('noRights')}</p>
      )}
    </>
  )
}
