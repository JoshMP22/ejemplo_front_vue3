<!-- src/views/auth/LoginView.vue -->
<template>
  <v-container fluid class="fill-height login-bg">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4">

        <v-card class="pa-8 elevation-4" rounded="xl">

          <!-- Logo / Título -->
          <div class="text-center mb-6">
            <v-avatar color="primary" size="64" class="mb-4">
              <v-icon icon="mdi-shield-lock-outline" size="36" color="white" />
            </v-avatar>
            <h1 class="text-h5 font-weight-bold">DAOS System</h1>
            <p class="text-body-2 text-medium-emphasis mt-1">Ingresa tus credenciales para continuar</p>
          </div>

          <!-- Alerta de error global -->
          <v-alert
            v-if="errorMsg"
            type="error"
            variant="tonal"
            density="compact"
            class="mb-4"
            closable
            @click:close="errorMsg = ''"
          >
            {{ errorMsg }}
          </v-alert>

          <!-- Formulario -->
          <v-form ref="formRef" @submit.prevent="handleLogin">

            <!-- Usuario -->
            <v-text-field
              v-model="form.usuario"
              label="Usuario"
              prepend-inner-icon="mdi-account-outline"
              variant="outlined"
              density="comfortable"
              :rules="rules.usuario"
              autocomplete="username"
              class="mb-2"
            />

            <!-- Contraseña -->
            <v-text-field
              v-model="form.password"
              label="Contraseña"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              variant="outlined"
              density="comfortable"
              :rules="rules.password"
              autocomplete="current-password"
              @click:append-inner="showPassword = !showPassword"
              class="mb-4"
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="loading"
              :disabled="loading"
            >
              <v-icon start>mdi-login</v-icon>
              Ingresar
            </v-btn>

          </v-form>

        </v-card>

        <p class="text-center text-caption text-medium-emphasis mt-4">
          DAOS System &copy; {{ new Date().getFullYear() }}
        </p>

      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter }     from 'vue-router'
import { useAuthStore }  from '@/stores/auth'
import { useNotify }     from '@/composables/useNotify'

const router    = useRouter()
const authStore = useAuthStore()
const { success, error: notifyError } = useNotify()

// ─── Estado local ─────────────────────────────────────────────────────────────
const formRef      = ref(null)
const loading      = ref(false)
const showPassword = ref(false)
const errorMsg     = ref('')

// La API de DAOS usa "usuario" (no email)
const form = reactive({
  usuario:  '',
  password: '',
})

// ─── Reglas de validación ─────────────────────────────────────────────────────
const rules = {
  usuario: [
    v => !!v || 'El usuario es requerido',
    v => v.length >= 2 || 'Mínimo 2 caracteres',
  ],
  password: [
    v => !!v || 'La contraseña es requerida',
    v => v.length >= 4 || 'Mínimo 4 caracteres',
  ],
}

// ─── Login ────────────────────────────────────────────────────────────────────
async function handleLogin() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  loading.value  = true
  errorMsg.value = ''

  try {
    // tipo_usuario: 0 y fecha_nacimiento: null según la API de DAOS
    const data = await authStore.login(form.usuario, form.password, 0, null)

    success(`Bienvenido, ${data.nickname ?? form.usuario}`)

    // Si el backend indica que debe cambiar su contraseña
    if (data.reinicio_contrasena === 1) {
      router.push({ name: 'cambiar-contrasena' })
      return
    }

    // Redirigir según rol o query param redirect
    const redirect = router.currentRoute.value.query.redirect
    if (redirect) {
      router.push(redirect)
      return
    }

    switch (data.rol) {
      case 'GESTION DE USUARIOS':
        router.push({ name: 'usuarios' })
        break
      default:
        router.push({ name: 'dashboard' })
    }

  } catch (e) {
    const msg = e?.response?.data?.mensaje
              ?? e?.message
              ?? 'Credenciales incorrectas'
    errorMsg.value = msg
    notifyError(msg)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-bg {
  background: linear-gradient(135deg, #1a237e 0%, #283593 50%, #3949ab 100%);
  min-height: 100vh;
}
</style>
