<script setup>
import { onMounted, ref } from 'vue'
import FeaturedRestaurantsSection from '../components/FeaturedRestaurantsSection.vue'
import FlashDealsSection from '../components/FlashDealsSection.vue'
import HeroSection from '../components/HeroSection.vue'
import HowItWorksSection from '../components/HowItWorksSection.vue'
import OrderCtaSection from '../components/OrderCtaSection.vue'
import PopularItemsSection from '../components/PopularItemsSection.vue'
import flashDealsData from '../data/flash-deals.json'

import { getRestaurants } from '../lib/restaurants.js'
import { getPopularItems } from '../lib/items.js'

const flashDeals = ref(flashDealsData)
const popularItems = ref([])
const restaurants = ref([])
const isLoadingRestaurants = ref(true)
const restaurantsError = ref('')

onMounted(async () => {
  try {
    restaurants.value = await getRestaurants()
    popularItems.value = await getPopularItems()
  } catch (error) {
    restaurantsError.value = error instanceof Error ? error.message : 'Unable to load restaurants'
  } finally {
    isLoadingRestaurants.value = false
  }
})
</script>

<template>
    <HeroSection />
    <FlashDealsSection :deals="flashDeals" />
    <HowItWorksSection />
    <PopularItemsSection :items="popularItems" />
    <p v-if="isLoadingRestaurants" class="restaurant-message">Loading restaurants...</p>
    <p v-else-if="restaurantsError" class="restaurant-message error" role="alert">{{ restaurantsError }}</p>
    <FeaturedRestaurantsSection v-else-if="restaurants.length" :restaurants="restaurants" />
    <OrderCtaSection />
</template>

<style scoped>
.restaurant-message { padding: 32px 20px; color: #737b84; text-align: center; }
.restaurant-message.error { color: #dc2626; }
</style>