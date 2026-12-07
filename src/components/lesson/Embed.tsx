import { useState } from 'react'
import { embedDrive, embedYoutube, linkLuar } from '../../lib/tautan'
import { Ikon } from '../ui/Ikon'
import { gayaTombol } from '../ui/gayaTombol'

function LinkBiasa({ link, judul }: { link: string; judul: string }) {
  const href = linkLuar(link)
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noreferrer" className="tautan inline-flex items-center gap-2">
      <Ikon nama="keluar" /> {judul}
    </a>
  )
}

/** YouTube baru dihubungi setelah tombol putar diklik. */
export function Video({ link, judul = 'Video materi' }: { link: string; judul?: string }) {
  const [putar, setPutar] = useState(false)
  const src = embedYoutube(link)
  if (!src) return <LinkBiasa link={link} judul={judul} />

  return (
    <div className="aspect-video overflow-hidden rounded-xl bg-navy">
      {putar ? (
        <iframe
          src={src}
          title={judul}
          className="size-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPutar(true)}
          className="latar-navy flex size-full flex-col items-center justify-center gap-3 px-6 text-krem transition-colors hover:bg-navy-muda"
        >
          <span className="grid size-16 place-items-center rounded-full border border-emas text-emas-terang">
            <Ikon nama="putar" className="size-7" />
          </span>
          <span className="font-semibold">{judul}</span>
          <span className="text-base text-kabut">Putar dari YouTube</span>
        </button>
      )}
    </div>
  )
}

/** PDF Google Drive baru dimuat setelah diminta. */
export function PdfDrive({ link, judul }: { link: string; judul: string }) {
  const [buka, setBuka] = useState(false)
  const src = embedDrive(link)
  const href = linkLuar(link)
  if (!href) return null

  return (
    <div className="kartu overflow-hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 p-5">
        <Ikon nama="dokumen" className="size-7 text-emas-tua" />
        <div className="min-w-40 flex-1">
          <p className="font-semibold">{judul}</p>
          <a href={href} target="_blank" rel="noreferrer" className="tautan text-base">
            Buka di tab baru
          </a>
        </div>
        {src && (
          <button type="button" className={gayaTombol.garis} aria-expanded={buka} onClick={() => setBuka(!buka)}>
            {buka ? 'Tutup' : 'Baca di sini'}
          </button>
        )}
      </div>
      {buka && src && <iframe src={src} title={judul} className="h-[75vh] w-full border-t border-garis" />}
    </div>
  )
}
