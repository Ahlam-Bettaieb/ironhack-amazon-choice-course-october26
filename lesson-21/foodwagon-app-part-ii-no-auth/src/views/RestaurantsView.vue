<script setup>
import { onMounted, ref } from 'vue'
import FeaturedRestaurantsSection from '../components/FeaturedRestaurantsSection.vue'
import SiteFooter from '../components/SiteFooter.vue'
import topCitiesData from '../data/top-cities.json'
import { getRestaurants } from '../lib/restaurants.js'

const restaurants = ref([])
const topCities = ref(topCitiesData)
const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    restaurants.value = await getRestaurants()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to load restaurants'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>

  <main class="restaurants-page">
    <section class="page-intro">
      <p class="eyebrow">Foodwagon restaurants</p>
      <h1>Find your next favorite meal</h1>
      <p>Explore restaurants near you and discover something delicious.</p>
    </section>

    <p v-if="isLoading" class="data-message">Loading restaurants...</p>
    <p v-else-if="errorMessage" class="data-message error" role="alert">{{ errorMessage }}</p>
    <p v-else-if="restaurants.length === 0" class="data-message">No restaurants found.</p>

    <FeaturedRestaurantsSection
      v-else
      title="All Restaurants"
      :restaurants="restaurants"
      :show-view-all="false"
    />
  </main>

  <SiteFooter :cities="topCities" />
</template>

<style scoped>
.restaurants-page {
  min-height: 50vh;
  padding-bottom: 24px;
  background: #fffaf3;
}

.page-intro {
  padding: 48px 20px 20px;
  text-align: center;
}

.page-intro .eyebrow {
  margin: 0 0 10px;
  color: #f97316;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.page-intro h1 {
  margin: 0;
  color: #212b36;
  font-size: clamp(28px, 4vw, 42px);
}

.page-intro > p:last-child {
  margin: 12px 0 0;
  color: #737b84;
}

.data-message { padding: 32px 20px; color: #737b84; text-align: center; }
.data-message.error { color: #dc2626; }

@media (max-width: 600px) {
  .page-intro {
    padding-top: 36px;
  }
}
</style>
