import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'/farpoint-rift/',build:{rollupOptions:{input:{game:resolve('index.html'),development:resolve('development.html'),adventurePreview:resolve('adventure-preview.html')}}}});
