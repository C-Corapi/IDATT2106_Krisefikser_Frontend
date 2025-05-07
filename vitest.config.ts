import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config'
import path from 'path'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      coverage: {
        exclude: [
          'src/components/icons/**',
          'src/types/**', // Exclude the icons directory
          '*.d.ts',
          '*.config.ts',
          'cypress/**'
        ],
      },
    },
    resolve: {
        alias: {
          '@': path.resolve(__dirname, './src'),
        },
      },
  }),
)
