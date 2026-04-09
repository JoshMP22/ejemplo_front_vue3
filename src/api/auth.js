// src/api/auth.js
// La API de DAOS recibe: tipo_usuario, usuario, password, fecha_nacimiento
import http from '@/api/http'
import { ENDPOINTS } from '@/api/endpoints'

const apiAuth = {
  /**
   * @param {string} usuario
   * @param {string} password
   * @param {number} tipo_usuario  - 0 por defecto
   * @param {string|null} fecha_nacimiento
   */
  async login(usuario, password, tipo_usuario = 0, fecha_nacimiento = null) {
    const { data } = await http.post(ENDPOINTS.AUTH.LOGIN, {
      tipo_usuario,
      usuario,
      password,
      fecha_nacimiento,
    })

    // El servidor devuelve { codigo, mensaje, data: { ... } }
    if (data.codigo !== 200) {
      throw new Error(data.mensaje ?? 'Error al iniciar sesión')
    }

    // Devuelve: { rol, accessToken, refreshToken, nickname, fotografia, id, reinicio_contrasena }
    return data.data
  },

  async logout() {
    try {
      const { data } = await http.post(ENDPOINTS.AUTH.LOGOUT)
      return data
    } catch {
      // Ignorar si el token ya expiró
    }
  },
}

export default apiAuth
