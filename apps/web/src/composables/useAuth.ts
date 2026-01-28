import { computed } from 'vue'
import { signIn, signUp, signOut, useSession } from '@/lib/auth'

export function useAuth() {
  const session = useSession()

  const user = computed(() => session.data?.user ?? null)
  const isAuthenticated = computed(() => !!session.data?.user)
  const isLoading = computed(() => session.isPending)

  async function login(email: string, password: string) {
    return signIn.email({ email, password })
  }

  async function register(name: string, email: string, password: string) {
    return signUp.email({ name, email, password })
  }

  async function logout() {
    return signOut()
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout
  }
}
