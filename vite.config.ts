import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['json', 'text', 'lcov'],
      thresholds: { lines: 91, functions: 91, branches: 91, statements: 91 },
      include: ['src/lib/**/*.ts'],
    },
  },
})
