// FILE: src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import LandingView    from '../views/LandingView.vue'
import LoginView      from '../views/LoginView.vue'
import RegisterView   from '../views/RegisterView.vue'
import DashboardView  from '../views/DashboardView.vue'

const routes = [
  { path: '/',          component: LandingView,   name: 'landing'   },
  { path: '/login',     component: LoginView,      name: 'login'     },
  { path: '/register',  component: RegisterView,   name: 'register'  },
  {
    path: '/dashboard',
    component: DashboardView,
    name: 'dashboard',
    meta: { requiresAuth: true }
  },
  // 404 catch-all
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

// Navigation Guard — protect dashboard
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login' })
  } else {
    next()
  }
})

export default router
