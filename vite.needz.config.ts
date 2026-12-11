import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({base:'./',publicDir:false,plugins:[react()],define:{'import.meta.env.BASE_URL':JSON.stringify('../'),'process.env.NODE_ENV':'"production"'},build:{outDir:'public/needz-embed',emptyOutDir:true,lib:{entry:'src/needz/embed/main.tsx',formats:['es'],fileName:()=> 'needz.js'},rollupOptions:{output:{assetFileNames:'[name][extname]'}}}});
