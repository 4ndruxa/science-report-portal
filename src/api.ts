import { supabase } from './supabase'
import type {
  Kpi,
  NewPublication,
  NewsItem,
  Project,
  ProjectEvent,
  Publication,
  Report,
  TeamMember,
  User,
  WorkPackage,
} from './types'

function db() {
  if (!supabase) throw new Error('Базу даних не підключено')
  return supabase
}

export async function getProject(): Promise<Project | null> {
  const { data, error } = await db().from('project').select('*').maybeSingle()
  if (error) throw error
  return data
}

export async function getTeam(): Promise<TeamMember[]> {
  const { data, error } = await db().from('team_members').select('*').order('position')
  if (error) throw error
  return data
}

export async function getNews(): Promise<NewsItem[]> {
  const { data, error } = await db().from('news').select('*').order('published_on', { ascending: false })
  if (error) throw error
  return data
}

export async function getUser(): Promise<User | null> {
  if (!supabase) return null
  const { data } = await supabase.auth.getSession()
  const user = data.session?.user
  if (!user) return null
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle()
  if (error) throw error
  return { email: user.email ?? '', role: profile?.role ?? null }
}

export async function signIn(email: string, password: string) {
  const { error } = await db().auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  // local: сеанс у цьому браузері завершується навіть без зв’язку із сервером
  await db().auth.signOut({ scope: 'local' })
}

export async function getWorkPackages(): Promise<WorkPackage[]> {
  const { data, error } = await db()
    .from('work_packages')
    .select('*, deliverables(*)')
    .order('code')
    .order('code', { referencedTable: 'deliverables' })
  if (error) throw error
  return data
}

export async function getPublications(): Promise<Publication[]> {
  const { data, error } = await db()
    .from('publications')
    .select('*')
    .order('published_on', { ascending: false })
  if (error) throw error
  return data
}

export async function addPublication(publication: NewPublication) {
  const { error } = await db().from('publications').insert(publication)
  if (error) throw error
}

export async function getEvents(): Promise<ProjectEvent[]> {
  const { data, error } = await db().from('events').select('*')
  if (error) throw error
  return data
}

export async function getKpis(): Promise<Kpi[]> {
  const { data, error } = await db().from('kpis').select('*').order('position')
  if (error) throw error
  return data
}

export async function getReports(): Promise<Report[]> {
  const { data, error } = await db().from('reports').select('*').order('period_start', { ascending: false })
  if (error) throw error
  return data
}
