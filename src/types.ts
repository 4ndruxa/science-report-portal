export interface Project {
  title_uk: string
  title_en: string
  number: string
  funder_uk: string
  program_uk: string
  starts_on: string
  ends_on: string
  abstract_uk: string
  goal_uk: string
  tasks_uk: string[]
}

export interface TeamMember {
  id: number
  name_uk: string
  role_uk: string
  affiliation_uk: string
  orcid: string | null
}

export interface NewsItem {
  id: number
  title_uk: string
  body_uk: string
  published_on: string
}

export type Role = 'admin' | 'manager' | 'member'

export interface User {
  email: string
  /** null — обліковий запис є, але роль ще не призначено */
  role: Role | null
}
