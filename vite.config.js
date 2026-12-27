import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
    },
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        { name: 'vendor', test: /node_modules[\\/](react|react-dom)[\\/]/ },
                        { name: 'dnd', test: /node_modules[\\/]@dnd-kit[\\/]/ },
                        { name: 'framer', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/ },
                        { name: 'dexie', test: /node_modules[\\/](dexie|zustand)[\\/]/ },
                    ],
                },
            },
        },
    },
});
