export default defineNuxtPlugin(() => {
  if (process.client) {
    const stored = localStorage.getItem('theme')
    if (stored === 'dark') {
      document.body.classList.add('dark')
    } else if (stored === 'light') {
      document.body.classList.remove('dark')
    } else {
      // Kein gespeicherter Wert -> Systempräferenz nutzen (CSS macht das automatisch); nur Body-Klasse entfernen
      document.body.classList.remove('dark')
    }
  }
})
