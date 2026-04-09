<!-- src/App.vue -->
<template>
  <router-view />

  <!-- Snackbar global de notificaciones (useNotify) -->
  <v-snackbar
    v-model="snackbar.show"
    :color="snackbar.color"
    :timeout="3500"
    location="bottom right"
    rounded="lg"
  >
    {{ snackbar.text }}
    <template #actions>
      <v-btn variant="text" @click="snackbar.show = false">Cerrar</v-btn>
    </template>
  </v-snackbar>
</template>

<script setup>
import { useNotify } from '@/composables/useNotify'
const { snackbar } = useNotify()
</script>
