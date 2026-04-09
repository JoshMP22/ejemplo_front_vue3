<!-- src/views/usuarios/UsuariosView.vue -->
<template>
  <v-app>
    <!-- Barra de navegación -->
    <v-app-bar color="primary" elevation="2">
      <v-btn icon="mdi-arrow-left" @click="router.push({ name: 'dashboard' })" />
      <v-app-bar-title>
        <v-icon icon="mdi-account-group" class="mr-2" />
        Gestión de Usuarios
      </v-app-bar-title>

      <template #append>
        <v-btn
          variant="tonal"
          color="white"
          prepend-icon="mdi-logout"
          @click="handleLogout"
        >
          Salir
        </v-btn>
      </template>
    </v-app-bar>

    <v-main>
      <v-container class="py-6">

        <v-row class="mb-4" align="center">
          <v-col>
            <h2 class="text-h5 font-weight-bold">Usuarios del sistema</h2>
          </v-col>
          <v-col cols="auto">
            <v-btn color="primary" prepend-icon="mdi-plus">
              Nuevo usuario
            </v-btn>
          </v-col>
        </v-row>

        <!-- Tabla placeholder -->
        <v-card rounded="lg" elevation="1">
          <v-card-text>
            <v-alert type="info" variant="tonal">
              Conecta esta vista con el endpoint de usuarios de tu API.
            </v-alert>
          </v-card-text>
        </v-card>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { useRouter }    from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router    = useRouter()
const authStore = useAuthStore()

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'login' })
}
</script>
