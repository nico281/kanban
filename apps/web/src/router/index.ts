import { createRouter, createWebHistory } from 'vue-router'
import { authClient } from '@/lib/auth'
import './types'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'board',
      component: () => import('@/views/BoardView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { guest: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { guest: true }
    }
  ]
})

// Navigation guard
router.beforeEach(async (to, _from, next) => {
  // Usar getSession() directamente en vez del composable
  const { data: session } = await authClient.getSession()

  const isAuthenticated = !!session?.user

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'login' })
  } else if (to.meta.guest && isAuthenticated) {
    next({ name: 'board' })
  } else {
    next()
  }
})

export default router
