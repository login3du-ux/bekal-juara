import fs from 'node:fs'
import path from 'node:path'
import { normalizePath, type Plugin } from 'vite'
import { parse } from 'yaml'
import type {
  Blok,
  DataKonten,
  IsiPelajaran,
  Modul,
  PelajaranMeta,
  Penyusun,
  Quiz,
  QuizMeta,
  Status,
  TanyaJawab,
} from '../src/types/konten.ts'

const ID_KONTEN = 'virtual:konten'
const ID_QUIZ = 'virtual:quiz'
const STATUS: readonly Status[] = ['kosong', 'review', 'terbit']

type Data = Record<string, unknown>

/**
 * Membaca src/content saat build. File yang salah isi diberi peringatan lalu
 * dilewati, sehingga satu kesalahan tidak mematikan seluruh situs.
 */
export function konten(): Plugin {
  let akar = ''
  let peringatkan: (pesan: string) => void = console.warn

  const sudahDiperingatkan = new Set<string>()

  const daftar = (folder: string, ext: string) => {
    const lokasi = path.join(akar, folder)
    if (!fs.existsSync(lokasi)) return []
    return fs
      .readdirSync(lokasi)
      .filter((f) => f.endsWith(ext))
      .sort()
      .map((f) => path.join(lokasi, f))
  }

  function bacaAman<T>(file: string, baca: (isi: string, slug: string) => T): T | null {
    try {
      return baca(fs.readFileSync(file, 'utf8'), path.basename(file, path.extname(file)))
    } catch (e) {
      const sebab = e instanceof Error ? e.message : String(e)
      const pesan = `[konten] ${path.relative(akar, file)} dilewati: ${sebab}`
      if (!sudahDiperingatkan.has(pesan)) peringatkan(pesan)
      sudahDiperingatkan.add(pesan)
      return null
    }
  }

  function kumpulkan(): { data: DataKonten; quiz: Record<string, Quiz> } {
    const modul = daftar('modul', '.md')
      .map((f) => bacaAman(f, bacaModul))
      .filter((m) => m !== null)
    const slugModul = new Set(modul.map((m) => m.slug))
    const cekModul = (slug: string) => {
      if (!slugModul.has(slug)) throw new Error(`modul "${slug}" tidak ditemukan`)
    }

    const pelajaran = daftar('pelajaran', '.md')
      .map((f) =>
        bacaAman(f, (isi, slug) => {
          const { meta } = bacaPelajaran(isi, slug)
          cekModul(meta.modul)
          return meta
        }),
      )
      .filter((p) => p !== null)

    const quiz: Record<string, Quiz> = {}
    const quizMeta: QuizMeta[] = []
    for (const f of daftar('quiz', '.json')) {
      bacaAman(f, (isi, slug) => {
        const q = bacaQuiz(isi)
        cekModul(q.modul)
        if (quiz[q.modul]) throw new Error(`modul "${q.modul}" sudah punya quiz lain`)
        quiz[q.modul] = q
        quizMeta.push({ modul: q.modul, judul: q.judul, status: q.status, jumlahSoal: q.soal.length, slug })
      })
    }

    modul.sort((a, b) => a.urutan - b.urutan || a.judul.localeCompare(b.judul))
    pelajaran.sort((a, b) => a.urutan - b.urutan || a.judul.localeCompare(b.judul))
    return { data: { modul, pelajaran, quiz: quizMeta }, quiz }
  }

  return {
    name: 'bekal-juara:konten',
    enforce: 'pre',
    configResolved(config) {
      akar = path.join(config.root, 'src/content')
      peringatkan = (pesan) => config.logger.warn(pesan)
    },
    resolveId(id) {
      return id === ID_KONTEN || id === ID_QUIZ ? `\0${id}` : undefined
    },
    load(id) {
      if (id !== `\0${ID_KONTEN}` && id !== `\0${ID_QUIZ}`) return
      const { data, quiz } = kumpulkan()
      return `export default ${JSON.stringify(id === `\0${ID_KONTEN}` ? data : quiz)}`
    },
    transform(kode, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.md') || !file.startsWith(normalizePath(path.join(akar, 'pelajaran')))) return
      let isi: IsiPelajaran | null = null
      try {
        isi = bacaPelajaran(kode, path.basename(file, '.md')).isi
      } catch {
        // Peringatannya sudah muncul saat virtual:konten dibaca.
      }
      return { code: `export default ${JSON.stringify(isi)}`, map: null, moduleType: 'js' }
    },
    configureServer(server) {
      const segarkan = (file: string) => {
        if (!normalizePath(file).startsWith(normalizePath(akar))) return
        for (const id of [ID_KONTEN, ID_QUIZ]) {
          const m = server.moduleGraph.getModuleById(`\0${id}`)
          if (m) server.moduleGraph.invalidateModule(m)
        }
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', segarkan).on('unlink', segarkan).on('change', segarkan)
    },
  }
}

// ---------- pembaca & validasi ----------

function pisahFrontmatter(mentah: string): { fm: Data; isi: string } {
  const cocok = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(mentah.trimStart())
  if (!cocok) throw new Error('bagian frontmatter (di antara dua baris ---) tidak ditemukan')
  const fm: unknown = parse(cocok[1])
  if (!fm || typeof fm !== 'object' || Array.isArray(fm)) throw new Error('frontmatter kosong atau salah format')
  return { fm: fm as Data, isi: cocok[2].trim() }
}

function teks(v: unknown): string {
  if (typeof v === 'string') return v.trim()
  return typeof v === 'number' ? String(v) : ''
}

function angka(v: unknown, bawaan: number): number {
  const n = typeof v === 'string' && v.trim() ? Number(v) : v
  return typeof n === 'number' && Number.isFinite(n) ? n : bawaan
}

function larik(v: unknown): Data[] {
  return Array.isArray(v) ? v.filter((x): x is Data => !!x && typeof x === 'object') : []
}

function wajib(data: Data, kunci: string): string {
  const isi = teks(data[kunci])
  if (!isi) throw new Error(`"${kunci}" wajib diisi`)
  return isi
}

/** Editor menyimpan nama file modul, mis. "framework.md". Slug tanpa .md juga diterima. */
function bacaSlugModul(data: Data): string {
  return path.posix.basename(wajib(data, 'modul'), '.md')
}

function bacaStatus(v: unknown): Status {
  const s = teks(v) || 'kosong'
  if (!STATUS.includes(s as Status)) throw new Error(`status "${s}" tidak dikenal (pakai: ${STATUS.join(', ')})`)
  return s as Status
}

function bacaModul(mentah: string, slug: string): Modul {
  const { fm, isi } = pisahFrontmatter(mentah)
  return {
    slug,
    judul: wajib(fm, 'judul'),
    ringkas: wajib(fm, 'ringkas'),
    cabang: teks(fm.cabang) || wajib(fm, 'judul'),
    video: teks(fm.video) || undefined,
    deskripsi: isi,
    urutan: angka(fm.urutan, 99),
    tujuan: Array.isArray(fm.tujuan) ? fm.tujuan.map(teks).filter(Boolean) : [],
    penyusun: larik(fm.penyusun)
      .map((p): Penyusun => ({ nama: teks(p.nama), peran: teks(p.peran), bio: teks(p.bio) || undefined }))
      .filter((p) => p.nama),
    faq: larik(fm.faq)
      .map((f): TanyaJawab => ({ tanya: teks(f.tanya), jawab: teks(f.jawab) }))
      .filter((f) => f.tanya && f.jawab),
  }
}

function bacaPelajaran(mentah: string, slug: string): { meta: PelajaranMeta; isi: IsiPelajaran } {
  const { fm, isi } = pisahFrontmatter(mentah)
  const pdf = teks(fm.pdf)
  const status = bacaStatus(fm.status)
  const blok = larik(fm.blok)
    .map(bacaBlok)
    .filter((b) => b !== null)
  return {
    meta: {
      slug,
      judul: wajib(fm, 'judul'),
      modul: bacaSlugModul(fm),
      urutan: angka(fm.urutan, 99),
      menit: angka(fm.menit, 0),
      // Link PDF sudah ditempel berarti modul siap dibaca, walau statusnya lupa diganti.
      status: status === 'kosong' && /^https?:\/\//.test(pdf) ? 'terbit' : status,
      penulis: teks(fm.penulis) || undefined,
      pdf: pdf || undefined,
    },
    isi: { isi, blok },
  }
}

/** Blok yang belum lengkap (mis. link video masih kosong) tidak ditampilkan. */
function bacaBlok(b: Data): Blok | null {
  const isi = teks(b.isi)
  const judul = teks(b.judul)
  const link = teks(b.link)
  const keterangan = teks(b.keterangan) || undefined
  switch (teks(b.jenis)) {
    case 'teks':
      return isi ? { jenis: 'teks', isi } : null
    case 'gambar':
      return teks(b.gambar) ? { jenis: 'gambar', gambar: teks(b.gambar), alt: teks(b.alt), keterangan } : null
    case 'video':
      return link ? { jenis: 'video', link, judul: judul || undefined } : null
    case 'pdf_drive':
      return link ? { jenis: 'pdf_drive', link, judul: judul || 'Materi PDF' } : null
    case 'file':
      return teks(b.file) ? { jenis: 'file', file: teks(b.file), judul: judul || 'Unduh file', keterangan } : null
    case 'tips':
      return isi ? { jenis: 'tips', isi, judul: judul || undefined } : null
    case 'bpc':
      return isi ? { jenis: 'bpc', isi } : null
    default:
      return null
  }
}

function bacaQuiz(mentah: string): Quiz {
  const data = JSON.parse(mentah) as Data
  const soal = larik(data.soal).map((s, i) => {
    const pilihan = larik(s.pilihan)
      .map((p) => ({ teks: teks(p.teks), benar: p.benar === true }))
      .filter((p) => p.teks)
    if (pilihan.length < 2) throw new Error(`soal ${i + 1} butuh minimal 2 pilihan`)
    if (pilihan.filter((p) => p.benar).length !== 1) throw new Error(`soal ${i + 1} harus punya tepat 1 pilihan benar`)
    return { pertanyaan: wajib(s, 'pertanyaan'), pilihan, penjelasan: teks(s.penjelasan) }
  })
  return { modul: bacaSlugModul(data), judul: teks(data.judul) || 'Quiz', status: bacaStatus(data.status), soal }
}
