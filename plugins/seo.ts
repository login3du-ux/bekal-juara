import type { HtmlTagDescriptor, Plugin } from 'vite'
import { situs, teknis } from '../src/config.ts'

/** Mengisi title, meta description, dan Open Graph di index.html dari config. */
export function seoStatis(): Plugin {
  return {
    name: 'bekal-juara:seo',
    transformIndexHtml(html) {
      const url = (process.env.SITE_URL || teknis.url).replace(/\/+$/, '')
      const judul = `${situs.nama}: ${situs.tagline}`
      const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: 'meta', attrs, injectTo: 'head' })
      const tags = [
        meta({ name: 'description', content: situs.deskripsi }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:locale', content: 'id_ID' }),
        meta({ property: 'og:site_name', content: situs.nama }),
        meta({ property: 'og:title', content: judul }),
        meta({ property: 'og:description', content: situs.deskripsi }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
      ]
      if (url) {
        tags.push(
          meta({ property: 'og:url', content: `${url}/` }),
          meta({ property: 'og:image', content: `${url}/og-image.png` }),
          meta({ property: 'og:image:alt', content: situs.nama }),
          { tag: 'link', attrs: { rel: 'canonical', href: `${url}/` }, injectTo: 'head' },
        )
      }
      return { html: html.replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(judul)}</title>`), tags }
    },
  }
}

function escapeHtml(teks: string) {
  return teks.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
