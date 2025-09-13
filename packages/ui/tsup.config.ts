import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  // Do not bundle React (and JSX runtime) — treat them as peer dependencies
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  treeshake: true,
})
