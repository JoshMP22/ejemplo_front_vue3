// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

import App    from './App.vue'
import router from './router'

// ── Vuetify: tema con colores de DAOS ────────────────────────────────────────
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary:   '#1a237e',   // azul oscuro corporativo
          secondary: '#3949ab',
          accent:    '#5c6bc0',
          success:   '#2e7d32',
          warning:   '#f57f17',
          error:     '#c62828',
          info:      '#0277bd',
        },
      },
    },
  },
  icons: {
    defaultSet: 'mdi',
  },
})

const pinia = createPinia()
const app   = createApp(App)

app.use(pinia)
app.use(router)
app.use(vuetify)

app.mount('#app')
