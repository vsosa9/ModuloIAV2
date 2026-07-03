import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' produces relative asset paths so the same build works on
// GitHub Pages (project subpath), Netlify and Firebase Hosting without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
});
