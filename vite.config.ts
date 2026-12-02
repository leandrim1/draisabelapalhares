import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    /* O build de SSR só existe durante o `npm run build`, para gerar o HTML
       estático: ele sai com nome fixo e é apagado logo depois. */
    rollupOptions: isSsrBuild
      ? { output: { entryFileNames: 'entry-server.js' } }
      : {
          output: {
            entryFileNames: 'assets/js/[name]-[hash].js',
            chunkFileNames: 'assets/js/[name]-[hash].js',
            assetFileNames: (info) => {
              const nome = info.names?.[0] ?? '';
              if (nome.endsWith('.css')) return 'assets/css/[name]-[hash][extname]';
              return 'assets/[name]-[hash][extname]';
            },
          },
        },
  },
}));
