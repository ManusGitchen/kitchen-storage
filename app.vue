<template>
  <div class="layout">
  <header class="app-header">
    <nav class="main-nav">
      <NuxtLink to="/" aria-label="Home" class="home-link" @click="onNavClick"><FontAwesomeIcon icon="house" /></NuxtLink>
      <NuxtLink to="/add" @click="onNavClick">Neu</NuxtLink>
    </nav>
    <ThemeToggle />
  </header>
  <main class="app-main">
    <NuxtPage />
  </main>
  </div>
</template>

<script setup lang="ts">
import ThemeToggle from './components/ThemeToggle.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
function onNavClick() { /* no-op after removal of mobile menu */ }
</script>

<style scoped>
.app-header { display: flex; align-items: center; padding: 0.6rem 0.9rem; border-bottom: 1px solid var(--color-border); background: var(--color-bg); position: sticky; top:0; z-index:10; gap:0.75rem; justify-content: space-between; }
.main-nav { display: flex; gap: 1rem; }
.app-header a { text-decoration: none; color: inherit; font-weight: 500; display:inline-flex; align-items:center; }
.home-link { font-size: 1.05rem; }
.app-header a:hover { text-decoration: underline; }
@media (max-width: 700px) {
  .main-nav { gap: 0.85rem; }
  .app-header { padding: 0.55rem 0.8rem; }
}
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.app-main { padding: 1rem; max-width: 1000px; margin: 0 auto; flex:1; width:100%; box-sizing:border-box; }
</style>
