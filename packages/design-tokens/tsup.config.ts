import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    colors: 'src/colors.ts',
    typography: 'src/typography.ts',
    elevation: 'src/elevation.ts',
    motion: 'src/motion.ts',
    shape: 'src/shape.ts',
    state: 'src/state.ts'
  },
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true
})
