/**
 * Pengaturan situs.
 *
 * Nama, tagline, tim, mentor, kontak, FAQ, dan section nilai disimpan di
 * src/content/situs.json supaya bisa diedit dari halaman admin.
 * Pengaturan teknis (alamat situs, repo GitHub) ada di bawah.
 */
import type { Situs } from './types/konten.ts'
import dataSitus from './content/situs.json' with { type: 'json' }

const mentah = dataSitus as unknown as Partial<Situs>

export const situs: Situs = {
  nama: mentah.nama || 'Bekal Juara',
  tagline: mentah.tagline || '',
  deskripsi: mentah.deskripsi || '',
  tim: mentah.tim ?? [],
  mentor: mentah.mentor ?? [],
  kontak: mentah.kontak ?? [],
  faq: mentah.faq ?? [],
  nilai: {
    judul: mentah.nilai?.judul || '',
    isi: mentah.nilai?.isi || '',
    dalil: mentah.nilai?.dalil || '',
    sumber: mentah.nilai?.sumber || '',
  },
}

export const teknis = {
  /** Alamat situs tanpa garis miring di akhir. Saat deploy diisi otomatis lewat env SITE_URL. */
  url: '',
  /** Repo GitHub, mis. pemilik: 'budi', nama: 'bekal-juara'. Kosong = editor belum tersambung. */
  repo: { pemilik: '', nama: '', cabang: 'main' },
}
