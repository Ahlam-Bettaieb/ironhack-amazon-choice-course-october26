<script setup lang="ts">
    import { onMounted, ref } from 'vue'
    import { supabase } from './lib/supabaseClient'

    const users = ref([])
    const error = ref(null)

    async function getUsers() {
      const { data, error: fetchError } = await supabase.from('users').select() // demande de selectionner tous les utilisateurs de la table 'users' dans Supabase
      console.log('data', data)
      if (fetchError) {
        error.value = fetchError.message
        return
      }
      users.value = data
    }
    onMounted(() => {
      getUsers()
    })
</script>

<template>
  <p v-if="error">Error loading users: {{ error }}</p>
  <ul v-else>
    <li v-for="user in users" :key="user.id">{{ user.first_name }} {{ user.last_name }}, </li>
  </ul>
</template>

<style scoped></style>
