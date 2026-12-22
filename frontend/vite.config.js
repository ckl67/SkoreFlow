import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
// Active setup uses .env.vm.dev with a direct VITE_API_URL
// (http://192.168.1.249:8080/api/v1), so backend CORS remains required.
// A same-origin proxy would only bypass CORS for requests actually routed
// through the proxy instead of calling the absolute API URL directly.
// with
//  .env
//    VITE_API_URL=/api/v1
// and
//    "build": "bash -c 'set -a; eval \"$(npm -s run version:env)\"; set +a; exec vite build'",
//  we use the proxy declared in vite.config.ts,
// so there’s no need for CORS
// With
// .env.vm.dev
//    VITE_API_URL=http://192.168.1.249:8080/api/v1
// and therefore
//    "build-vm": "bash -c 'set -a; eval \"$(npm -s run version:env)\"; set +a; exec vite build --mode vm.dev'",
// Here, it runs straight through, and the CORS header is required
// to allow the request to proceed
export default defineConfig({
  plugins: [react(), tailwindcss()],
  css: {
    devSourcemap: true, // <-- Added: Allows you to view your original Tailwind classes in the browser inspector
  },
  build: {
    sourcemap: true, // Enables the generation of source maps
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080/',
        changeOrigin: true,
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // idem like nginx config.ts
        changeOrigin: true,
      },
    },
    watch: {
      // Force Vite to check regularly whether files have changed
      // Essential for shared/network folders
      usePolling: true,
    },
    sourcemapIgnoreList: false, // Prevents Vite from hiding certain files in VS Code
  },
  optimizeDeps: {},
});
