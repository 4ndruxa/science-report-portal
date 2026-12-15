import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

// Без змінних середовища (наприклад, у тестах) сайт відкривається, але показує повідомлення замість даних
export const supabase = url && key ? createClient(url, key) : null
