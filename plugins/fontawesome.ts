import { library, config } from '@fortawesome/fontawesome-svg-core'
// Importiere die FontAwesome CSS hier explizit und verhindere automatische Injektion
import '@fortawesome/fontawesome-svg-core/styles.css'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faUtensils, faPlus, faTrash, faMoon, faSun, faHouse, faBars, faChevronLeft } from '@fortawesome/free-solid-svg-icons'

// Verhindere automatische CSS-Injektion (wir importieren Styles manuell oben)
config.autoAddCss = false

library.add(faUtensils, faPlus, faTrash, faMoon, faSun, faHouse, faBars, faChevronLeft)

export default defineNuxtPlugin(nuxtApp => {
  // Registriere in kebab-case um Konsistenz in Templates zu gewährleisten
  nuxtApp.vueApp.component('font-awesome-icon', FontAwesomeIcon)
  // zusätzlich PascalCase registrieren, damit bestehende Templates wie <FontAwesomeIcon /> weiterhin funktionieren
  nuxtApp.vueApp.component('FontAwesomeIcon', FontAwesomeIcon)
})
