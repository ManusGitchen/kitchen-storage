// Global components typing so TypeScript recognizes app-wide components like FontAwesomeIcon
import { Component } from 'vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    FontAwesomeIcon: Component
    'font-awesome-icon': Component
  }
}

export {}
