import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: new URL('index.html', import.meta.url).pathname,
        terms: new URL('tingimused.html', import.meta.url).pathname,
        notFound: new URL('404.html', import.meta.url).pathname,
      },
    },
  },
})
