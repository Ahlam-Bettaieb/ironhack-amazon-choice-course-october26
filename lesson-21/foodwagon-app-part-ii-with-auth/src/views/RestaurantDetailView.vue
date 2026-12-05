<script setup>
import { inject, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import RestaurantDetail from '../components/RestaurantDetail.vue'
import { deleteRestaurant as removeRestaurant, getRestaurant } from '../lib/restaurants.js'

const route = useRoute()
const router = useRouter()
const authUser = inject('authUser')
const restaurant = ref(null)
const isLoading = ref(true)
const isDeleting = ref(false)
const deleteError = ref('')
const loadError = ref('')

onMounted(async () => {
  try {
    restaurant.value = await getRestaurant(route.params.id)
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : 'Unable to load restaurant'
  } finally {
    isLoading.value = false
  }
})

const deleteRestaurant = async () => {
  if (!window.confirm(`Delete ${restaurant.value.name}?`)) return

  isDeleting.value = true
  deleteError.value = ''

  try {
    await removeRestaurant(route.params.id)
    router.push('/restaurants')
  } catch (error) {
    deleteError.value = error instanceof Error ? error.message : 'Unable to delete restaurant'
  } finally {
    isDeleting.value = false
  }
}
</script>

<template>
  <main class="detail-page">
    <div class="page-actions">
      <RouterLink to="/restaurants" class="back-link">← Back to restaurants</RouterLink>
      <div v-if="restaurant && authUser" class="restaurant-actions">
        <RouterLink :to="`/restaurants/${restaurant.id}/edit`" class="edit-button">
          Edit
        </RouterLink>
        <button type="button" class="delete-button" :disabled="isDeleting" @click="deleteRestaurant">
          {{ isDeleting ? 'Deleting...' : 'Delete' }}
        </button>
      </div>
    </div>
    <p v-if="deleteError" class="delete-error" role="alert">{{ deleteError }}</p>
    <p v-if="isLoading" class="page-message">Loading restaurant...</p>
    <p v-else-if="loadError" class="load-error" role="alert">{{ loadError }}</p>

    <RestaurantDetail v-else-if="restaurant" :restaurant="restaurant" />

    <section v-else-if="!isLoading" class="not-found">
      <h1>Restaurant not found</h1>
      <p>No restaurant matches ID {{ route.params.id }}.</p>
      <RouterLink to="/restaurants">View all restaurants</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.detail-page {
  min-height: 70vh;
  padding: 48px 20px 64px;
  background: #fffaf3;
}
.page-actions {
  max-width: 1180px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0 auto 20px;
}
.restaurant-actions { display: flex; gap: 10px; }
.edit-button, .delete-button {
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}
.edit-button { color: #212b36; background: #fff; border: 1px solid #dfe3e8; }
.delete-button { color: white; background: #dc2626; }
.delete-button:disabled { cursor: wait; opacity: 0.65; }
.delete-error { max-width: 1180px; margin: 0 auto 16px; color: #dc2626; }
.load-error, .page-message { max-width: 1180px; margin: 24px auto; color: #737b84; }
.load-error { color: #dc2626; }
.back-link {
  color: #737b84;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}
.back-link:hover { color: #f97316; }
.not-found {
  max-width: 680px;
  margin: 40px auto;
  padding: 48px 24px;
  border-radius: 16px;
  background: white;
  text-align: center;
  box-shadow: 0 12px 40px rgba(33, 43, 54, 0.08);
}
.not-found h1 { margin-top: 0; }
.not-found p { color: #737b84; }
.not-found a {
  display: inline-block;
  margin-top: 12px;
  color: #f97316;
  font-weight: 700;
}
</style>
