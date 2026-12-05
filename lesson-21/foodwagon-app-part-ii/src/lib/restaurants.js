import { supabase } from './supabaseClient'

const restaurantFields = ['name', 'mark', 'hours', 'rating', 'status', 'color', 'logo', 'image']

function toRestaurantPayload(restaurant) {
  return Object.fromEntries(
    restaurantFields.map((field) => [field, String(restaurant[field] ?? '').trim()]),
  )
}

export async function getRestaurants() {
  const { data, error } = await supabase.from('restaurants').select('*').order('id')

  if (error) throw new Error(error.message)
  return data
}

export async function getRestaurant(id) {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw new Error(error.message)
  return data
}

export async function createRestaurant(restaurant) {
  const { data, error } = await supabase
    .from('restaurants')
    .insert(toRestaurantPayload(restaurant))
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

export async function updateRestaurant(id, restaurant) {
  const { data, error } = await supabase
    .from('restaurants')
    .update(toRestaurantPayload(restaurant))
    .eq('id', id)
    .select()
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error('Restaurant not found')
  return data
}

export async function deleteRestaurant(id) {
  const { data, error } = await supabase
    .from('restaurants')
    .delete()
    .eq('id', id)
    .select('id')
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error('Restaurant not found')
  return data
}
