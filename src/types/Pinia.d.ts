// src/pinia.d.ts
import 'pinia'
import type { PersistedStateOptions } from 'pinia-plugin-persistedstate'

declare module 'pinia' {
  export interface DefineSetupStoreOptions<Id, S, G, A> {
    persist?: boolean | PersistedStateOptions
  }
}
