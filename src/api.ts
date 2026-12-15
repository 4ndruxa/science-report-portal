import { supabase } from './supabase'
import type { Project } from './types'

function db() {
  if (!supabase) throw new Error('Базу даних не підключено')
  return supabase
}

export async function getProject(): Promise<Project | null> {
  const { data, error } = await db().from('project').select('*').maybeSingle()
  if (error) throw error
  return data
}
