// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  // ── Rutas públicas ─────────────────────────────────────────────────────────
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { public: true },
  },
  {
    path: '/cambiar-contrasena',
    name: 'cambiar-contrasena',
    component: () => import('@/views/auth/CambiarContrasenaView.vue'),
    meta: { requiresAuth: true },
  },

  // ── Rutas protegidas ────────────────────────────────────────────────────────
  { path: '/', redirect: '/dashboard' },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/usuarios',
    name: 'usuarios',
    component: () => import('@/views/usuarios/UsuariosView.vue'),
    meta: { requiresAuth: true, roles: ['GESTION DE USUARIOS'] },
  },

  // ── Fallback ────────────────────────────────────────────────────────────────
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Guard: se ejecuta ANTES de cada cambio de ruta
router.beforeEach((to) => {
  const auth = useAuthStore()

  // Sin sesión intentando entrar a ruta protegida → login
  if (to.meta.requiresAuth && !auth.isLogged)
    return { name: 'login', query: { redirect: to.fullPath } }

  // Ya logueado intentando ir al login → dashboard
  if (to.meta.public && auth.isLogged)
    return { name: 'dashboard' }

  // Rol incorrecto para la ruta → dashboard
  if (to.meta.roles?.length && !to.meta.roles.includes(auth.rol))
    return { name: 'dashboard' }
})

export default router
