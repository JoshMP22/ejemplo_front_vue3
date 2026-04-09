<!-- src/views/DashboardView.vue -->
<template>
  <v-app>
    <!-- Barra de navegación -->
    <v-app-bar color="primary" elevation="2">
      <v-app-bar-title>
        <v-icon icon="mdi-shield-lock-outline" class="mr-2" />
        DAOS System
      </v-app-bar-title>

      <template #append>
        <!-- Nombre del usuario -->
        <v-chip color="white" variant="tonal" class="mr-3">
          <v-icon start>mdi-account</v-icon>
          {{ authStore.nickname || 'Usuario' }}
        </v-chip>

        <!-- Rol -->
        <v-chip color="white" variant="outlined" class="mr-3" size="small">
          {{ authStore.rol }}
        </v-chip>

        <!-- Botón cerrar sesión -->
        <v-btn
          variant="tonal"
          color="white"
          prepend-icon="mdi-logout"
          @click="handleLogout"
          :loading="loggingOut"
        >
          Salir
        </v-btn>
      </template>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-main>
      <v-container class="py-8">

        <v-row>
          <v-col cols="12">
            <h2 class="text-h5 font-weight-bold mb-1">Panel principal</h2>
            <p class="text-body-2 text-medium-emphasis">
              Bienvenido al sistema. Usa el menú para navegar.
            </p>
          </v-col>
        </v-row>

        <!-- Tarjetas de acceso rápido -->
        <v-row class="mt-4">

          <v-col
            v-for="card in cards"
            :key="card.title"
            cols="12" sm="6" md="4"
          >
            <v-card
              :color="card.color"
              rounded="lg"
              class="pa-4"
              variant="tonal"
              :to="card.to"
            >
              <div class="d-flex align-center mb-2">
                <v-icon :icon="card.icon" size="32" class="mr-3" />
                <span class="text-h6 font-weight-medium">{{ card.title }}</span>
              </div>
              <p class="text-body-2">{{ card.desc }}</p>
            </v-card>
          </v-col>

        </v-row>

        <!-- Info de sesión (debug) -->
        <v-row class="mt-6">
          <v-col cols="12">
            <v-expansion-panels>
              <v-expansion-panel title="Información de sesión">
                <v-expansion-panel-text>
                  <v-table density="compact">
                    <tbody>
                      <tr><td><strong>Usuario</strong></td><td>{{ authStore.nickname }}</td></tr>
                      <tr><td><strong>Rol</strong></td><td>{{ authStore.rol }}</td></tr>
                      <tr><td><strong>ID</strong></td><td>{{ authStore.user?.id }}</td></tr>
                      <tr><td><strong>Sesión activa</strong></td><td>{{ authStore.isLogged }}</td></tr>
                    </tbody>
                  </v-table>
                </v-expansion-panel-text>
              </v-expansion-panel>
            </v-expansion-panels>
          </v-col>
        </v-row>

      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter }    from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotify }    from '@/composables/useNotify'

const router    = useRouter()
const authStore = useAuthStore()
const { success } = useNotify()

const loggingOut = ref(false)

const cards = [
  {
    title: 'Usuarios',
    desc:  'Gestión de cuentas de usuario del sistema.',
    icon:  'mdi-account-group',
    color: 'primary',
    to:    '/usuarios',
  },
  {
    title: 'Reportes',
    desc:  'Consulta y exporta reportes del sistema.',
    icon:  'mdi-chart-bar',
    color: 'success',
    to:    '/dashboard',
  },
  {
    title: 'Configuración',
    desc:  'Ajustes generales y preferencias.',
    icon:  'mdi-cog-outline',
    color: 'secondary',
    to:    '/dashboard',
  },
]

async function handleLogout() {
  loggingOut.value = true
  await authStore.logout()
  success('Sesión cerrada correctamente')
  router.push({ name: 'login' })
}
</script>
