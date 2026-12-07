function urlAman(mentah: string): URL | null {
  try {
    const url = new URL(mentah.trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null
  } catch {
    return null
  }
}

/** Link luar yang aman dibuka, atau null (mis. javascript:). */
export const linkLuar = (mentah: string) => urlAman(mentah)?.href ?? null

/** Alamat embed YouTube tanpa cookie, atau null kalau bukan link video YouTube. */
export function embedYoutube(mentah: string): string | null {
  const url = urlAman(mentah)
  if (!url) return null
  const host = url.hostname.replace(/^(www|m)\./, '')
  let id: string | null | undefined
  if (host === 'youtu.be') id = url.pathname.split('/')[1]
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = url.pathname === '/watch' ? url.searchParams.get('v') : /^\/(?:embed|shorts|live)\/([^/]+)/.exec(url.pathname)?.[1]
  }
  return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null
}

/** Alamat pratinjau Google Drive/Docs/Slides, atau null kalau bukan link file Drive. */
export function embedDrive(mentah: string): string | null {
  const url = urlAman(mentah)
  if (!url) return null
  if (url.hostname === 'drive.google.com') {
    const id = /^\/file\/(?:u\/\d+\/)?d\/([\w-]{10,})/.exec(url.pathname)?.[1] ?? url.searchParams.get('id')
    return id && /^[\w-]{10,}$/.test(id) && !url.pathname.includes('/folders') ? `https://drive.google.com/file/d/${id}/preview` : null
  }
  if (url.hostname === 'docs.google.com') {
    const cocok = /^\/(document|presentation|spreadsheets)\/(?:u\/\d+\/)?d\/([\w-]{10,})/.exec(url.pathname)
    return cocok ? `https://docs.google.com/${cocok[1]}/d/${cocok[2]}/preview` : null
  }
  return null
}

/** Media dari admin ditulis "/media/...", sementara situs bisa berada di subfolder. */
export function alamatMedia(mentah: string): string {
  const alamat = mentah.trim().replace(/^\/?public\//, '/')
  if (/^\/?media\//.test(alamat)) return `${import.meta.env.BASE_URL}${alamat.replace(/^\//, '')}`
  return linkLuar(alamat) ?? ''
}

/** Link kontak: web atau email. */
export const linkKontak = (mentah: string) => (/^mailto:[^\s]+@[^\s]+$/.test(mentah.trim()) ? mentah.trim() : linkLuar(mentah))
