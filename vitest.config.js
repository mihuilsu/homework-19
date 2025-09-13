import { defineConfig } from 'vitest/config'

export default defineConfig({
  
  server: {
    open:true
  },

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.js'],
    include: ['**/*.test.js'],
    silent: true
  }
}) 
