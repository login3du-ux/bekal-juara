import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { nomorModul } from '../../lib/konten'
import { ringkasModul, useProgress } from '../../lib/progress'
import type { Modul } from '../../types/konten'
import { ProgressBar } from '../ui/ProgressBar'
import { DaftarIsi } from './DaftarIsi'

/** Kerangka halaman belajar dan quiz: progress di atas, daftar di samping. */
export function RuangBelajar({ modul, aktif, children }: { modul: Modul; aktif: string; children: ReactNode }) {
  const { persen } = ringkasModul(useProgress(), modul.slug)
  return (
    <>
      <div className="latar-navy sticky top-16 z-20 bg-navy text-krem">
        <div className="wadah flex min-h-13 items-center gap-5">
          <Link to={`/modul/${modul.slug}`} className="min-w-0 flex-1 truncate font-serif hover:underline">
            Materi {nomorModul(modul.slug)}: {modul.judul}
          </Link>
          <span className="text-base" aria-hidden="true">
            {persen}%
          </span>
          <div className="w-20 sm:w-40">
            <ProgressBar persen={persen} label="Progress materi" gelap />
          </div>
        </div>
      </div>
      <div className="wadah grid gap-8 py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14 lg:py-12">
        <div>
          <DaftarIsi key={aktif} modul={modul} aktif={aktif} />
        </div>
        <div className="max-w-2xl min-w-0">{children}</div>
      </div>
    </>
  )
}
