// Minimal declaration so TS does not error if optional dependency missing.
declare module 'better-sqlite3' {
  interface Statement {
    run(...params: unknown[]): { lastInsertRowid: number }
    all(...params: unknown[]): unknown[]
    get(...params: unknown[]): unknown
  }
  class Database {
    constructor(path: string)
    prepare(sql: string): Statement
  }
  export = Database
}
