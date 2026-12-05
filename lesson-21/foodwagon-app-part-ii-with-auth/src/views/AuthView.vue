<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supabase } from '../lib/supabaseClient'

const route = useRoute()
const router = useRouter()
const email = ref('')
const password = ref('')
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const isSignup = computed(() => route.path === '/signup')
const title = computed(() => (isSignup.value ? 'Create your account' : 'Welcome back'))

async function submit() {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    if (isSignup.value) {
      const { data, error } = await supabase.auth.signUp({
        email: email.value.trim(),
        password: password.value,
      })
      if (error) throw error

      if (!data.session) {
        successMessage.value = 'Check your email to confirm your account, then log in.'
        return
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.value.trim(),
        password: password.value,
      })
      if (error) throw error
    }

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/')
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to authenticate'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <p class="eyebrow">Foodwagon account</p>
      <h1>{{ title }}</h1>
      <p v-if="route.query.error" class="error" role="alert">{{ route.query.error }}</p>
      <form @submit.prevent="submit">
        <label>
          Email
          <input v-model="email" type="email" autocomplete="email" required />
        </label>
        <label>
          Password
          <input
            v-model="password"
            :autocomplete="isSignup ? 'new-password' : 'current-password'"
            type="password"
            minlength="6"
            required
          />
        </label>
        <p v-if="errorMessage" class="error" role="alert">{{ errorMessage }}</p>
        <p v-if="successMessage" class="success" role="status">{{ successMessage }}</p>
        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in' }}
        </button>
      </form>
      <p class="switch-mode">
        {{ isSignup ? 'Already have an account?' : 'New to Foodwagon?' }}
        <RouterLink :to="isSignup ? '/login' : '/signup'">
          {{ isSignup ? 'Log in' : 'Sign up' }}
        </RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.auth-page { min-height: 65vh; padding: 56px 20px; background: #fffaf3; }
.auth-card { max-width: 440px; margin: 0 auto; padding: 36px; border-radius: 16px; background: white; box-shadow: 0 12px 40px rgba(33, 43, 54, 0.08); }
.eyebrow { margin: 0 0 8px; color: #f97316; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
h1 { margin: 0 0 24px; color: #212b36; }
form { display: grid; gap: 18px; }
label { display: grid; gap: 8px; color: #212b36; font-size: 13px; font-weight: 700; }
input { width: 100%; height: 44px; border: 1px solid #dfe3e8; border-radius: 8px; padding: 0 12px; }
button { min-height: 44px; border-radius: 8px; background: #f9a51b; color: white; font-weight: 700; }
button:disabled { cursor: wait; opacity: 0.65; }
.error, .success { margin: 0; font-size: 14px; }
.error { color: #dc2626; }
.success { color: #15803d; }
.switch-mode { margin: 22px 0 0; color: #737b84; font-size: 14px; }
.switch-mode a { color: #f97316; font-weight: 700; }
@media (max-width: 600px) { .auth-card { padding: 26px 20px; } }
</style>
