import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the same build works at a site root (Vercel)
// and inside a sub-path such as GitHub Pages project sites.
export default defineConfig({
  plugins: [react()],
  base: './',
});
