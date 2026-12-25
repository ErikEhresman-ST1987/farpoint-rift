import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'/farpoint-rift/',build:{rollupOptions:{input:{game:resolve('index.html'),development:resolve('development.html'),graphicsLab:resolve('graphics-lab/index.html'),captain:resolve('captain/index.html')}}}});
