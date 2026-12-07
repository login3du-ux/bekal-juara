export type Status = 'kosong' | 'review' | 'terbit'

export interface TanyaJawab {
  tanya: string
  jawab: string
}

export interface Penyusun {
  nama: string
  peran: string
  bio?: string
}

export interface Modul {
  slug: string
  judul: string
  ringkas: string
  /** Teks pendek di cabang issue tree beranda. */
  cabang: string
  /** Link video YouTube yang membahas keseluruhan materi. */
  video?: string
  deskripsi: string
  urutan: number
  tujuan: string[]
  penyusun: Penyusun[]
  faq: TanyaJawab[]
}

export interface PelajaranMeta {
  slug: string
  judul: string
  modul: string
  urutan: number
  menit: number
  status: Status
  penulis?: string
  /** Link PDF modul di Google Drive. */
  pdf?: string
}

export type Blok =
  | { jenis: 'teks'; isi: string }
  | { jenis: 'gambar'; gambar: string; alt: string; keterangan?: string }
  | { jenis: 'video'; link: string; judul?: string }
  | { jenis: 'pdf_drive'; link: string; judul: string }
  | { jenis: 'file'; file: string; judul: string; keterangan?: string }
  | { jenis: 'tips'; isi: string; judul?: string }
  | { jenis: 'bpc'; isi: string }

export interface IsiPelajaran {
  isi: string
  blok: Blok[]
}

export interface Pilihan {
  teks: string
  benar: boolean
}

export interface Soal {
  pertanyaan: string
  pilihan: Pilihan[]
  penjelasan: string
}

export interface Quiz {
  modul: string
  judul: string
  status: Status
  soal: Soal[]
}

export interface QuizMeta {
  modul: string
  judul: string
  status: Status
  jumlahSoal: number
  /** Nama file di src/content/quiz, dipakai untuk link edit. */
  slug: string
}

export interface DataKonten {
  modul: Modul[]
  pelajaran: PelajaranMeta[]
  quiz: QuizMeta[]
}

export interface Kontak {
  label: string
  link: string
}

export interface Situs {
  nama: string
  tagline: string
  deskripsi: string
  tim: Penyusun[]
  mentor: Penyusun[]
  kontak: Kontak[]
  faq: TanyaJawab[]
  nilai: { judul: string; isi: string; dalil: string; sumber: string }
}
