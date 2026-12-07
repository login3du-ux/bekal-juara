import { useSyncExternalStore } from 'react'
import { pelajaranModul, pelajaranSiap, quizModul } from './konten'

const KUNCI = 'bekal-juara:progress:v1'

export interface HasilQuiz {
  skor: number
  total: number
  terbaik: number
}

interface Progress {
  selesai: Record<string, true>
  terakhir: Record<string, string>
  quiz: Record<string, HasilQuiz>
}

const KOSONG: Progress = { selesai: {}, terakhir: {}, quiz: {} }

const objek = <T>(v: unknown): Record<string, T> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, T>) : {}

function uraikan(mentah: string | null): Progress {
  try {
    const data = objek<unknown>(JSON.parse(mentah ?? '{}'))
    return { selesai: objek(data.selesai), terakhir: objek(data.terakhir), quiz: objek(data.quiz) }
  } catch {
    return KOSONG
  }
}

function baca(): Progress {
  try {
    return uraikan(localStorage.getItem(KUNCI))
  } catch {
    return KOSONG // storage diblokir: progress hanya bertahan selama halaman terbuka
  }
}

let kini = baca()
const pendengar = new Set<() => void>()
const kabari = () => pendengar.forEach((f) => f())

function ubah(berikut: Progress) {
  kini = berikut
  try {
    localStorage.setItem(KUNCI, JSON.stringify(kini))
  } catch {
    // Tetap jalan dari memori.
  }
  kabari()
}

try {
  window.addEventListener('storage', (e) => {
    if (e.key !== KUNCI && e.key !== null) return
    kini = baca()
    kabari()
  })
} catch {
  // Tidak masalah: sinkron antar-tab hanya pelengkap.
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (f) => {
      pendengar.add(f)
      return () => pendengar.delete(f)
    },
    () => kini,
  )
}

export function tandai(pelajaran: string, selesai: boolean) {
  const daftar = { ...kini.selesai }
  if (selesai) daftar[pelajaran] = true
  else delete daftar[pelajaran]
  ubah({ ...kini, selesai: daftar })
}

export function catatTerakhir(modul: string, pelajaran: string) {
  if (kini.terakhir[modul] === pelajaran) return
  ubah({ ...kini, terakhir: { ...kini.terakhir, [modul]: pelajaran } })
}

export function simpanQuiz(modul: string, skor: number, total: number) {
  const lama = kini.quiz[modul]
  // Rekor lama hanya berlaku kalau jumlah soalnya masih sama.
  const terbaik = lama?.total === total ? Math.max(skor, lama.terbaik) : skor
  ubah({ ...kini, quiz: { ...kini.quiz, [modul]: { skor, total, terbaik } } })
}

export interface RingkasanModul {
  /** Modul sudah punya isi yang bisa dibaca. */
  tersedia: boolean
  jumlah: number
  jumlahSelesai: number
  persen: number
  sudahMulai: boolean
  tuntas: boolean
  hasilQuiz?: HasilQuiz
  tujuan?: { label: string; ke: string }
}

/** Menghitung progress satu modul dan ke mana tombol Mulai/Lanjutkan mengarah. */
export function ringkasModul(p: Progress, modul: string): RingkasanModul {
  const semua = pelajaranModul(modul)
  const siap = pelajaranSiap(modul)
  const quiz = quizModul(modul)
  const hasilQuiz = quiz ? p.quiz[modul] : undefined
  const jumlahSelesai = siap.filter((x) => p.selesai[x.slug]).length
  const langkah = semua.length + 1 // semua pelajaran, termasuk yang belum terbit, ditambah quiz
  const langkahSelesai = jumlahSelesai + (hasilQuiz ? 1 : 0)
  const terakhir = siap.find((x) => x.slug === p.terakhir[modul])
  const sudahMulai = jumlahSelesai > 0 || !!terakhir || !!hasilQuiz
  const tuntas = langkahSelesai === langkah

  let tujuan: RingkasanModul['tujuan']
  if (siap.length) {
    const belum = terakhir && !p.selesai[terakhir.slug] ? terakhir : siap.find((x) => !p.selesai[x.slug])
    if (belum) tujuan = { label: sudahMulai ? 'Lanjutkan' : 'Mulai', ke: `/belajar/${modul}/${belum.slug}` }
    else if (quiz && !hasilQuiz) tujuan = { label: 'Kerjakan quiz', ke: `/quiz/${modul}` }
    else tujuan = { label: 'Pelajari lagi', ke: `/belajar/${modul}/${siap[0].slug}` }
  }

  return {
    tersedia: siap.length > 0,
    jumlah: semua.length,
    jumlahSelesai,
    persen: Math.round((langkahSelesai / langkah) * 100),
    sudahMulai,
    tuntas,
    hasilQuiz,
    tujuan,
  }
}
