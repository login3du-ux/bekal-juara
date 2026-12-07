import { alamatMedia } from '../../lib/tautan'
import type { Blok } from '../../types/konten'
import { Ikon } from '../ui/Ikon'
import { PdfDrive, Video } from './Embed'
import { Markdown } from './Markdown'

function Kotak({ judul, isi, gelap = false }: { judul: string; isi: string; gelap?: boolean }) {
  return (
    <aside
      className={gelap ? 'latar-navy rounded-xl bg-navy p-6 text-krem' : 'border-l-2 border-emas bg-krem-tua px-6 py-5'}
    >
      <p className={`mb-2 font-serif text-lg font-medium ${gelap ? 'text-emas-terang' : ''}`}>{judul}</p>
      <Markdown isi={isi} />
    </aside>
  )
}

function Gambar({ gambar, alt, keterangan }: { gambar: string; alt: string; keterangan?: string }) {
  const src = alamatMedia(gambar)
  if (!src) return null
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto max-w-full rounded-xl border border-garis"
      />
      {keterangan && <figcaption className="mt-2 text-base text-redup">{keterangan}</figcaption>}
    </figure>
  )
}

function FileUnduhan({ file, judul, keterangan }: { file: string; judul: string; keterangan?: string }) {
  const href = alamatMedia(file)
  if (!href) return null
  return (
    <a href={href} download className="kartu flex items-center gap-4 p-5 transition-colors hover:border-emas">
      <Ikon nama="unduh" className="size-7 text-emas-tua" />
      <span>
        <span className="block font-semibold">Unduh: {judul}</span>
        {keterangan && <span className="block text-base text-redup">{keterangan}</span>}
      </span>
    </a>
  )
}

export function BlokIsi({ blok }: { blok: Blok }) {
  switch (blok.jenis) {
    case 'teks':
      return <Markdown isi={blok.isi} />
    case 'gambar':
      return <Gambar {...blok} />
    case 'video':
      return <Video link={blok.link} judul={blok.judul} />
    case 'pdf_drive':
      return <PdfDrive link={blok.link} judul={blok.judul} />
    case 'file':
      return <FileUnduhan {...blok} />
    case 'tips':
      return <Kotak judul={blok.judul ?? 'Tips'} isi={blok.isi} />
    case 'bpc':
      return <Kotak judul="Kalau kamu ikut BPC" isi={blok.isi} gelap />
  }
}
