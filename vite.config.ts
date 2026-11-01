import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Listen on all interfaces so Docker can forward the port to the host.
  server: { host: '0.0.0.0', port: 3000, strictPort: true },
  // The React plugin must come after tanstackStart.
  plugins: [tanstackStart(), viteReact()],
})
