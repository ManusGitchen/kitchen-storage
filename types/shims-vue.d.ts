// Basic shim for importing .vue files if needed by tooling
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // Generic loose component type (props as Record<string, any>, slots unknown)
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}
