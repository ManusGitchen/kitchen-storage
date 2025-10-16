<template>
  <button
    class="theme-toggle"
    aria-label="Theme umschalten"
    @click="toggle"
  >
    <FontAwesomeIcon :icon="isDark ? 'sun' : 'moon'" />
    <span>{{ isDark ? 'Light' : 'Dark' }}</span>
  </button>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
const isDark = ref(false)

onMounted(() => {
  isDark.value = document.body.classList.contains('dark')
})

function toggle() {
  isDark.value = !isDark.value
  document.body.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}
</script>

<style scoped>
.theme-toggle { font-size: 0.8rem; }
.theme-toggle span { font-weight: 500; }
</style>
