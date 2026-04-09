<!-- src/views/auth/CambiarContrasenaView.vue -->
<template>
  <v-container fluid class="fill-height login-bg">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="5" lg="4">

        <v-card class="pa-8 elevation-4" rounded="xl">

          <div class="text-center mb-6">
            <v-avatar color="warning" size="64" class="mb-4">
              <v-icon icon="mdi-lock-reset" size="36" color="white" />
            </v-avatar>
            <h1 class="text-h5 font-weight-bold">Cambiar Contraseña</h1>
            <p class="text-body-2 text-medium-emphasis mt-1">
              Debes actualizar tu contraseña antes de continuar
            </p>
          </div>

          <v-alert type="info" variant="tonal" density="compact" class="mb-4">
            Esta es tu primera sesión. Por seguridad, asigna una nueva contraseña.
          </v-alert>

          <v-form ref="formRef" @submit.prevent="handleChange">

            <v-text-field
              v-model="form.nueva"
              label="Nueva contraseña"
              :type="show1 ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="show1 ? 'mdi-eye-off' : 'mdi-eye'"
              variant="outlined"
              density="comfortable"
              :rules="rules.nueva"
              @click:append-inner="show1 = !show1"
              class="mb-2"
            />

            <v-text-field
              v-model="form.confirmar"
              label="Confirmar contraseña"
              :type="show2 ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-check-outline"
              :append-inner-icon="show2 ? 'mdi-eye-off' : 'mdi-eye'"
              variant="outlined"
              density="comfortable"
              :rules="rules.confirmar"
              @click:append-inner="show2 = !show2"
              class="mb-4"
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="loading"
            >
              Cambiar contraseña
            </v-btn>

          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter }     from 'vue-router'
import { useNotify }     from '@/composables/useNotify'

const router = useRouter()
const { success, error: notifyError } = useNotify()

const formRef = ref(null)
const loading = ref(false)
const show1   = ref(false)
const show2   = ref(false)

const form = reactive({ nueva: '', confirmar: '' })

const rules = {
  nueva: [
    v => !!v              || 'Ingresa tu nueva contraseña',
    v => v.length >= 6    || 'Mínimo 6 caracteres',
  ],
  confirmar: [
    v => !!v                      || 'Confirma tu contraseña',
    v => v === form.nueva         || 'Las contraseñas no coinciden',
  ],
}

async function handleChange() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  loading.value = true
  try {
    // TODO: conectar con el endpoint real de cambio de contraseña
    await new Promise(r => setTimeout(r, 800))
    success('Contraseña actualizada correctamente')
    router.push({ name: 'dashboard' })
  } catch (e) {
    notifyError(e?.message ?? 'Error al cambiar la contraseña')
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
