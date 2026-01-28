import { createAuthClient } from 'better-auth/vue'

export const authClient = createAuthClient({
  baseURL: '' // Usa el proxy de Vite (/api/auth/*)
})

export const {
  signIn,
  signUp,
  signOut,
  useSession
} = authClient
