import { Link } from 'react-router'
import { nomorModul, pelajaranModul, totalMenit } from '../../lib/konten'
import { ringkasModul, useProgress } from '../../lib/progress'
import type { Modul, PelajaranMeta } from '../../types/konten'
import { Ikon } from '../ui/Ikon'
import { ProgressBar } from '../ui/ProgressBar'

function keterangan(r: ReturnType<typeof ringkasModul>) {
  if (!r.tersedia) return 'Materi sedang disusun tim'
  if (r.tuntas) return 'Modul selesai'
  if (r.sudahMulai) return `${r.jumlahSelesai} dari ${r.jumlah} pelajaran selesai`
  return null
}

export function KartuModul({ modul, cocok = [] }: { modul: Modul; cocok?: PelajaranMeta[] }) {
  const daftar = pelajaranModul(modul.slug)
  const r = ringkasModul(useProgress(), modul.slug)
  const status = keterangan(r)

  return (
    <article
      className={`kartu relative flex h-full flex-col p-6 transition-colors hover:border-emas ${r.sudahMulai ? 'border-t-2 border-t-emas' : ''}`}
    >
      <p className="text-base text-redup">Modul {nomorModul(modul.slug)}</p>
      <h3 className="mt-1 text-2xl">
        <Link to={`/modul/${modul.slug}`} className="after:absolute after:inset-0 after:rounded-[0.875rem]">
          {modul.judul}
        </Link>
      </h3>
      <p className="mt-2.5 mb-5 text-redup">{modul.ringkas}</p>
      {cocok.length > 0 && (
        <ul className="mb-5 border-l-2 border-emas pl-3 text-base">
          {cocok.map((p) => (
            <li key={p.slug}>{p.judul}</li>
          ))}
        </ul>
      )}
      <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 text-base text-redup">
        <span className="inline-flex items-center gap-1.5">
          <Ikon nama="buku" className="size-4.5" /> {daftar.length} pelajaran
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Ikon nama="jam" className="size-4.5" /> sekitar {totalMenit(daftar)} menit
        </span>
      </p>
      {r.sudahMulai && (
        <div className="mt-4">
          <ProgressBar persen={r.persen} label={`Progress ${modul.judul}`} />
        </div>
      )}
      {status && <p className="mt-3 text-base font-semibold">{status}</p>}
    </article>
  )
}

export function GridModul({ isi }: { isi: { modul: Modul; cocok?: PelajaranMeta[] }[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {isi.map(({ modul, cocok }) => (
        <li key={modul.slug}>
          <KartuModul modul={modul} cocok={cocok} />
        </li>
      ))}
    </ul>
  )
}
