import '@inertiajs/core'

/** Utilisateur connecté, tel que partagé par HandleInertiaRequests::share(). */
export interface AuthUser {
  id: number
  name: string
  email: string
}

declare module '@inertiajs/core' {
  export interface InertiaConfig {
    sharedPageProps: {
      auth: {
        user: AuthUser | null
      }
    }
    flashDataType: {
      success?: string
    }
  }
}
