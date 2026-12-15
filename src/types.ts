export interface Project {
  title_uk: string
  title_en: string
  number: string
  funder_uk: string
  funder_en: string
  program_uk: string
  program_en: string
  starts_on: string
  ends_on: string
  abstract_uk: string
  abstract_en: string
  goal_uk: string
  goal_en: string
  tasks_uk: string[]
  tasks_en: string[]
}

export interface TeamMember {
  id: number
  name_uk: string
  name_en: string
  role_uk: string
  role_en: string
  affiliation_uk: string
  affiliation_en: string
  orcid: string | null
}

export interface NewsItem {
  id: number
  title_uk: string
  title_en: string
  body_uk: string
  body_en: string
  published_on: string
}

export type Role = 'admin' | 'manager' | 'member'

export interface User {
  email: string
  /** null — обліковий запис є, але роль ще не призначено */
  role: Role | null
}

export type DeliverableStatus = 'planned' | 'in_progress' | 'done'

export interface Deliverable {
  code: string
  title_uk: string
  title_en: string
  due_on: string
  status: DeliverableStatus
}

export interface WorkPackage {
  code: string
  title_uk: string
  title_en: string
  starts_on: string
  ends_on: string
  deliverables: Deliverable[]
}

export type PublicationKind = 'article' | 'thesis' | 'monograph'
export type Indexing = 'scopus' | 'wos' | 'professional' | 'none'

export interface NewPublication {
  title: string
  authors: string
  venue: string | null
  published_on: string
  doi: string | null
  kind: PublicationKind
  indexing: Indexing
}

export interface Publication extends NewPublication {
  id: number
  /** Обчислює база з дати публікації */
  year: number
}

export interface ProjectEvent {
  id: number
  title_uk: string
  title_en: string
  kind: 'conference' | 'seminar' | 'workshop'
  held_on: string
  participants: number | null
  url: string | null
}

export interface Kpi {
  id: number
  title_uk: string
  title_en: string
  plan: number | null
  fact: number
}

export interface Report {
  id: number
  kind: 'interim' | 'final'
  period_start: string
  period_end: string
  status: 'draft' | 'submitted'
  submitted_on: string | null
  file_url: string | null
}
