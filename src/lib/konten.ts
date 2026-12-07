import data from 'virtual:konten'
import type { IsiPelajaran, Modul, PelajaranMeta, Quiz, QuizMeta } from '../types/konten'

export const semuaModul: Modul[] = data.modul
export const semuaPelajaran: PelajaranMeta[] = data.pelajaran
export const semuaQuiz: QuizMeta[] = data.quiz

const berkasPelajaran = import.meta.glob<{ default: IsiPelajaran | null }>('../content/pelajaran/*.md')

export const cariModul = (slug?: string) => semuaModul.find((m) => m.slug === slug)

export const nomorModul = (slug: string) => semuaModul.findIndex((m) => m.slug === slug) + 1

/** Semua pelajaran di satu modul, termasuk yang belum diisi. */
export const pelajaranModul = (modul: string) => semuaPelajaran.filter((p) => p.modul === modul)

export const bisaDibaca = (p: PelajaranMeta) => p.status !== 'kosong'

/** Hanya pelajaran yang sudah berisi. Progress dihitung dari sini. */
export const pelajaranSiap = (modul: string) => pelajaranModul(modul).filter(bisaDibaca)

/** Quiz yang sudah bisa dikerjakan. */
export const quizModul = (modul: string) =>
  semuaQuiz.find((q) => q.modul === modul && q.status !== 'kosong' && q.jumlahSoal > 0)

export const totalMenit = (daftar: PelajaranMeta[]) => daftar.reduce((n, p) => n + p.menit, 0)

export async function muatIsi(slug: string): Promise<IsiPelajaran | null> {
  const muat = berkasPelajaran[`../content/pelajaran/${slug}.md`]
  return muat ? (await muat()).default : null
}

export async function muatQuiz(modul: string): Promise<Quiz | null> {
  return (await import('virtual:quiz')).default[modul] ?? null
}

export interface HasilCari {
  modul: Modul
  cocok: PelajaranMeta[]
}

/** Pencarian sederhana: semua kata harus ada di judul/ringkasan modul atau judul pelajaran. */
export function cari(kueri: string): HasilCari[] {
  const kata = kueri.toLowerCase().split(/\s+/).filter(Boolean)
  const punya = (teks: string) => kata.every((k) => teks.toLowerCase().includes(k))
  return semuaModul.flatMap((modul) => {
    const cocok = kata.length ? pelajaranModul(modul.slug).filter((p) => punya(p.judul)) : []
    const diModul = punya(`${modul.judul} ${modul.ringkas} ${modul.deskripsi}`)
    return diModul || cocok.length ? [{ modul, cocok }] : []
  })
}
