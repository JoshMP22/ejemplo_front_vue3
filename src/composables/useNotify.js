// src/composables/useNotify.js
import { reactive } from 'vue'

const snackbar = reactive({
  show:  false,
  text:  '',
  color: 'success',
})

function show(text, color = 'success') {
  snackbar.text  = text
  snackbar.color = color
  snackbar.show  = true
}

export function useNotify() {
  return {
    snackbar,
    success: (text) => show(text, 'success'),
    error:   (text) => show(text, 'error'),
    info:    (text) => show(text, 'info'),
    warning: (text) => show(text, 'warning'),
  }
}
