import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import RestaurantsView from '../views/RestaurantsView.vue'
import AddRestaurantView from '../views/AddRestaurantView.vue'
import RestaurantDetailView from '../views/RestaurantDetailView.vue'
import EditRestaurantView from '../views/EditRestaurantView.vue'
import AuthView from '../views/AuthView.vue'
import { supabase } from '../lib/supabaseClient.js'

const routes = [
  { path: '/', component: HomeView },
  { path: '/restaurants', component: RestaurantsView },
  { path: '/restaurants/:id/edit', component: EditRestaurantView },
  { path: '/restaurants/:id', component: RestaurantDetailView },
  { path: '/add-restaurant', component: AddRestaurantView },
  { path: '/login', component: AuthView },
  { path: '/signup', component: AuthView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  if (to.path !== '/add-restaurant' && !to.path.endsWith('/edit')) return true

  const { data, error } = await supabase.auth.getSession()
  if (error) return { path: '/login', query: { redirect: to.fullPath, error: error.message } }
  if (!data.session) return { path: '/login', query: { redirect: to.fullPath } }

  return true
})

export default router