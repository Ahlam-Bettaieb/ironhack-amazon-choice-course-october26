<script setup>
</script>

<template>
  <header class="header">
   <RouterLink to="/" class="brand">
      <span class="brand-icon">🍴</span>
      <span>foodwagon</span>
    </RouterLink>
    <div class="delivery">
      <b>Deliver to:</b> <span>📍</span> Current Location
      <strong>Mohammadpur Bus Stand, Dhaka</strong>
    </div>
    <nav class="nav-actions">
      <a href="#">⌕ <strong>Search Food</strong></a>
      <RouterLink to="/add-restaurant" class="add-restaurant">＋ Add Restaurant</RouterLink>
      <!-- <form class="search-form" @submit.prevent>
        <input type="text" placeholder="Search food..." />
        <button type="submit">Search</button>
      </form> -->
      <span class="guest-label">Guest access</span>
    </nav>
  </header>
</template>

<style scoped>
.header { height: 64px; display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: center; padding: 0 7%; background: white; }
.brand { color: #f5a623; font-weight: 800; font-size: 20px; text-decoration: none; }
.brand-icon { color: #f97316; margin-right: 8px; }
.delivery { text-align: center; font-size: 12px; }
.delivery span { color: #f97316; }
.delivery strong { margin-left: 6px; }
.nav-actions { display: flex; justify-content: flex-end; gap: 20px; align-items: center; }
.nav-actions a { color: #212b36; text-decoration: none; font-size: 12px; }
.nav-actions a::first-letter { color: #f97316; }
.guest-label { color: #737b84; font-size: 12px; font-weight: 700; }

@media (max-width: 900px) {
  .header { grid-template-columns: 1fr auto; }
  .delivery { display: none; }
}

@media (max-width: 600px) {
  .header { padding: 0 16px; }
  .nav-actions a { display: none; }
  .nav-actions .add-restaurant { display: inline-flex; }
}
</style>
