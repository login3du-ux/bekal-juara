import { useEffect } from 'react'
import { situs } from '../config'

function aturMeta(kunci: 'name' | 'property', nama: string, isi: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${kunci}="${nama}"]`)
  if (isi === null) {
    el?.remove()
    return
  }
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(kunci, nama)
    document.head.append(el)
  }
  el.content = isi
}

/** Title dan meta description per halaman. */
export function useSeo(judul?: string, deskripsi: string = situs.deskripsi, noindex = false) {
  useEffect(() => {
    const lengkap = judul ? `${judul} | ${situs.nama}` : `${situs.nama}: ${situs.tagline}`
    document.title = lengkap
    aturMeta('name', 'description', deskripsi)
    aturMeta('property', 'og:title', lengkap)
    aturMeta('property', 'og:description', deskripsi)
    aturMeta('name', 'robots', noindex ? 'noindex' : null)
  }, [judul, deskripsi, noindex])
}
