import {defineConfig} from 'vite';
export default defineConfig({base:'./',clearScreen:false,server:{port:5173,strictPort:true},build:{outDir:'dist',target:'es2020',chunkSizeWarningLimit:1200}});
