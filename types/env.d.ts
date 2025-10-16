/// <reference types="node" />

declare namespace NodeJS {
  interface ProcessEnv {
    KITCHEN_STORAGE_MODE?: 'sqlite' | 'memory'
    KITCHEN_STORAGE_DB_PATH?: string
  }
}