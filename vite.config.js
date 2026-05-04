import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // إجبار النظام على عدم استخدام المحسنات التي تسبب الخطأ
      output: {
        format: 'es'
      }
    }
  },
  server: {
    watch: {
      usePolling: true
    },
    // تجاوز حماية المضيف
    hmr: {
      overlay: false
    }
  }
})

