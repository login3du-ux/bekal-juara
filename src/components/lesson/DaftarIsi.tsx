import { useState } from 'react'
import { Link } from 'react-router'
import { bisaDibaca, pelajaranModul, quizModul } from '../../lib/konten'
import { useProgress } from '../../lib/progress'
import type { Modul } from '../../types/konten'
import { Ikon } from '../ui/Ikon'

interface Props {
  modul: Modul
  /** Slug pelajaran yang sedang dibuka, atau "quiz". */
  aktif: string
}

const kelas = (aktif: boolean) =>
  `flex items-start gap-3 border-l-2 px-4 py-3 text-base leading-snug ${aktif ? 'border-emas bg-krem-tua font-semibold' : 'border-transparent'}`

function Tanda({ selesai }: { selesai: boolean }) {
  return (
    <span
      className={`mt-px grid size-5 shrink-0 place-items-center rounded-full border ${selesai ? 'border-emas bg-emas text-navy' : 'border-garis-input'}`}
    >
      {selesai && <Ikon nama="centang" className="size-3.5" />}
    </span>
  )
}

/** Sidebar pelajaran. Di HP dilipat dan dibuka lewat tombol. */
export function DaftarIsi({ modul, aktif }: Props) {
  const [buka, setBuka] = useState(false)
  const progress = useProgress()
  const daftar = pelajaranModul(modul.slug)
  const quiz = quizModul(modul.slug)

  return (
    <nav aria-label="Daftar modul" className="kartu overflow-hidden lg:sticky lg:top-36">
      <button
        type="button"
        aria-expanded={buka}
        aria-controls="daftar-isi"
        onClick={() => setBuka(!buka)}
        className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left font-semibold lg:hidden"
      >
        Daftar modul
        <Ikon nama="bawah" className={`size-5 transition-transform ${buka ? 'rotate-180' : ''}`} />
      </button>
      <ol
        id="daftar-isi"
        className={`${buka ? 'block' : 'hidden'} border-t border-garis py-2 lg:block lg:max-h-[calc(100dvh-11rem)] lg:overflow-y-auto lg:border-t-0`}
      >
        {modul.video && (
          <li>
            <Link to={`/modul/${modul.slug}`} className={`${kelas(false)} hover:bg-krem`}>
              <Ikon nama="putar" className="size-5 text-emas-tua" />
              Video pembahasan materi
            </Link>
          </li>
        )}
        {daftar.map((p) => {
          const selesai = !!progress.selesai[p.slug]
          return (
            <li key={p.slug}>
              {bisaDibaca(p) ? (
                <Link
                  to={`/belajar/${modul.slug}/${p.slug}`}
                  aria-current={p.slug === aktif ? 'page' : undefined}
                  className={`${kelas(p.slug === aktif)} hover:bg-krem`}
                >
                  <Tanda selesai={selesai} />
                  <span>
                    {p.judul}
                    {selesai && <span className="sr-only"> (selesai)</span>}
                  </span>
                </Link>
              ) : (
                <div className={`${kelas(p.slug === aktif)} text-redup`}>
                  <Tanda selesai={false} />
                  <span>
                    {p.judul} <span className="block text-sm">Segera hadir</span>
                  </span>
                </div>
              )}
            </li>
          )
        })}
        {quiz && (
          <li>
            <Link
              to={`/quiz/${modul.slug}`}
              aria-current={aktif === 'quiz' ? 'page' : undefined}
              className={`${kelas(aktif === 'quiz')} hover:bg-krem`}
            >
              <Tanda selesai={!!progress.quiz[modul.slug]} />
              {quiz.judul}
            </Link>
          </li>
        )}
      </ol>
    </nav>
  )
}
