import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { konten } from './plugins/konten.ts'
import { seoStatis } from './plugins/seo.ts'

// base relatif: situs jalan di alamat mana pun (mis. username.github.io/nama-repo/)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), konten(), seoStatis()],
})
