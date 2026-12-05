import { supabase } from './supabaseClient'

export async function getItems() {
  const { data, error } = await supabase.from('items').select('*').order('id')

  if (error) throw new Error(error.message)
  return data
}

export async function getPopularItems() {
  const { data, error } = await supabase.from('items').select('*').eq('isPopular', true).order('id')

  if (error) throw new Error(error.message)
  return data
}