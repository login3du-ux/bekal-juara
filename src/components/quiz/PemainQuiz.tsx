import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { simpanQuiz, useProgress } from '../../lib/progress'
import type { Quiz } from '../../types/konten'
import { gayaTombol } from '../ui/gayaTombol'
import { KartuSoal } from './KartuSoal'

export function PemainQuiz({ quiz }: { quiz: Quiz }) {
  const [ke, setKe] = useState(0)
  const [jawaban, setJawaban] = useState<number[]>([])
  const [usai, setUsai] = useState(false)
  const rekor = useProgress().quiz[quiz.modul]
  const area = useRef<HTMLDivElement>(null)
  const awal = useRef(true)

  // Pindahkan fokus ke soal/skor baru supaya pembaca layar mengikuti.
  useEffect(() => {
    if (awal.current) {
      awal.current = false
      return
    }
    area.current?.querySelector<HTMLElement>('h2')?.focus()
  }, [ke, usai])

  const total = quiz.soal.length
  const skor = jawaban.filter((j, i) => quiz.soal[i].pilihan[j].benar).length
  const dipilih = jawaban[ke] ?? null

  const lanjut = () => {
    if (ke + 1 < total) setKe(ke + 1)
    else {
      simpanQuiz(quiz.modul, skor, total)
      setUsai(true)
    }
  }

  const ulangi = () => {
    setJawaban([])
    setKe(0)
    setUsai(false)
  }

  if (usai) {
    return (
      <div ref={area}>
        <h2 tabIndex={-1} className="text-3xl outline-none">
          Skormu {skor} dari {total}
        </h2>
        <p className="mt-3 max-w-lg text-redup">
          {skor === total
            ? 'Semua jawabanmu benar. Kamu siap lanjut ke materi berikutnya.'
            : 'Baca lagi penjelasan soal yang belum tepat, lalu ulangi quiznya kapan saja.'}
          {rekor && rekor.terbaik > skor && ` Skor terbaikmu ${rekor.terbaik} dari ${rekor.total}.`}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className={gayaTombol.emas} onClick={ulangi}>
            Ulangi quiz
          </button>
          <Link to={`/modul/${quiz.modul}`} className={gayaTombol.garis}>
            Kembali ke materi
          </Link>
        </div>
        <h3 className="mt-12 text-xl">Pembahasan</h3>
        <ol className="mt-4 divide-y divide-garis border-y border-garis">
          {quiz.soal.map((s, i) => {
            const tepat = s.pilihan[jawaban[i]].benar
            return (
              <li key={i} className="py-5">
                <p className="font-semibold">{s.pertanyaan}</p>
                <p className={`mt-1 ${tepat ? 'text-benar' : 'text-salah'}`}>
                  {tepat ? 'Benar' : 'Jawabanmu'}: {s.pilihan[jawaban[i]].teks}
                </p>
                {!tepat && <p className="text-benar">Yang benar: {s.pilihan.find((p) => p.benar)?.teks}</p>}
                {s.penjelasan && <p className="mt-2 text-redup">{s.penjelasan}</p>}
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  return (
    <div ref={area}>
      <p className="mb-3 text-redup">
        Soal {ke + 1} dari {total}
        {rekor && ke === 0 && dipilih === null && `, skor terbaikmu ${rekor.terbaik} dari ${rekor.total}`}
      </p>
      <KartuSoal key={ke} soal={quiz.soal[ke]} dipilih={dipilih} onPilih={(i) => setJawaban([...jawaban, i])} />
      {dipilih !== null && (
        <button type="button" className={`${gayaTombol.navy} mt-7`} onClick={lanjut}>
          {ke + 1 < total ? 'Soal berikutnya' : 'Lihat skor'}
        </button>
      )}
    </div>
  )
}
