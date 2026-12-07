import { teknis } from '../config'

// Saat deploy, repo diisi otomatis oleh .github/workflows/deploy.yml.
const repo: string = import.meta.env.VITE_REPO || (teknis.repo.pemilik && `${teknis.repo.pemilik}/${teknis.repo.nama}`)
const cabang: string = import.meta.env.VITE_CABANG || teknis.repo.cabang

export const editorTersambung = /^[\w.-]+\/[\w.-]+$/.test(repo)

// Susunan alamat Pages CMS 3.x: /github/{pemilik}/{repo}/{cabang}/...
export const linkEditor = `https://app.pagescms.org/github/${repo}/${encodeURIComponent(cabang)}`

export const linkSitus = `${linkEditor}/file/situs`

/** Link langsung ke satu file di editor Pages CMS. */
export const linkEdit = (koleksi: 'modul' | 'pelajaran' | 'quiz', berkas: string) =>
  `${linkEditor}/collection/${koleksi}/entry/src/content/${koleksi}/${encodeURIComponent(berkas)}`

export const linkBaru = (koleksi: 'pelajaran' | 'quiz') => `${linkEditor}/collection/${koleksi}/new`
