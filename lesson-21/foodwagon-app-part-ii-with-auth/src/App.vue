<script setup>
import { onMounted, onUnmounted, provide, ref } from 'vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import topCitiesData from './data/top-cities.json'
import { supabase } from './lib/supabaseClient.js'

const topCities = ref(topCitiesData)
const user = ref(null)
const authError = ref('')
let authSubscription
provide('authUser', user)

onMounted(() => {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null
    authError.value = ''
  })

  authSubscription = data.subscription
})

onUnmounted(() => {
  authSubscription?.unsubscribe()
})

async function logout() {
  authError.value = ''
  const { error } = await supabase.auth.signOut()
  if (error) authError.value = error.message
}
</script>

<template>
  <SiteHeader :user="user" @logout="logout" />
  <p v-if="authError" class="auth-error" role="alert">{{ authError }}</p>

  <main>
    <RouterView />
  </main>

  <SiteFooter :cities="topCities" />
</template>

<style>
:root { font-family: Arial, Helvetica, sans-serif; color: #212b36; background: #fff; }
* { box-sizing: border-box; }
body { margin: 0; }
button, input { font: inherit; }
button { cursor: pointer; border: 0; }
.auth-error { margin: 0; padding: 10px 7%; color: #b91c1c; background: #fef2f2; }
</style>
