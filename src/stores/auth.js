// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import apiAuth from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  // Estado (se carga del localStorage al iniciar la app)
  const accessToken  = ref(localStorage.getItem('accessToken')  ?? null)
  const refreshToken = ref(localStorage.getItem('refreshToken') ?? null)
  const user         = ref(JSON.parse(localStorage.getItem('user') ?? 'null'))

  // Getters
  const isLogged           = computed(() => !!accessToken.value)
  const nickname           = computed(() => user.value?.nickname   ?? user.value?.usuario ?? '')
  const fotografia         = computed(() => user.value?.fotografia ?? null)
  const rol                = computed(() => user.value?.rol        ?? '')
  const reinicioContrasena = computed(() => user.value?.reinicio_contrasena === 1)

  // Login — la API de DAOS usa "usuario" (no email)
  async function login(usuario, password, tipo_usuario = 0, fecha_nacimiento = null) {
    const data = await apiAuth.login(usuario, password, tipo_usuario, fecha_nacimiento)
    setSession(data, usuario)
    return data
  }

  // Logout
  async function logout() {
    await apiAuth.logout()
    clearSession()
  }

  // Guardar sesión en memoria y localStorage
  function setSession(data, usuario = '') {
    accessToken.value  = data.accessToken
    refreshToken.value = data.refreshToken

    const userPayload = {
      id:                  data.id,
      usuario,
      nickname:            data.nickname,
      fotografia:          data.fotografia,
      rol:                 data.rol,
      reinicio_contrasena: data.reinicio_contrasena,
    }

    user.value = userPayload
    localStorage.setItem('accessToken',  data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    localStorage.setItem('user', JSON.stringify(userPayload))
  }

  // Borrar sesión
  function clearSession() {
    accessToken.value  = null
    refreshToken.value = null
    user.value         = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }

  function hasRole(role) { return rol.value === role }

  return {
    accessToken, refreshToken, user,
    isLogged, nickname, fotografia, rol, reinicioContrasena,
    login, logout, hasRole,
  }
})
