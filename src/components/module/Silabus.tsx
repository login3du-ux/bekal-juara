import { Link } from 'react-router'
import { bisaDibaca, pelajaranModul, quizModul } from '../../lib/konten'
import { ringkasModul, useProgress } from '../../lib/progress'
import { Ikon } from '../ui/Ikon'

function Titik({ selesai }: { selesai: boolean }) {
  return (
    <span
      className={`grid size-7 shrink-0 place-items-center rounded-full border ${selesai ? 'border-emas bg-emas text-navy' : 'border-garis-input bg-white'}`}
    >
      {selesai && <Ikon nama="centang" className="size-4" />}
    </span>
  )
}

export function Silabus({ modul }: { modul: string }) {
  const progress = useProgress()
  const quiz = quizModul(modul)
  const { hasilQuiz } = ringkasModul(progress, modul)
  const baris = 'flex items-center gap-4 px-5 py-4'

  return (
    <ol className="kartu divide-y divide-garis overflow-hidden">
      {pelajaranModul(modul).map((p) => {
        const selesai = !!progress.selesai[p.slug]
        return (
          <li key={p.slug}>
            {bisaDibaca(p) ? (
              <Link to={`/belajar/${modul}/${p.slug}`} className={`${baris} hover:bg-krem`}>
                <Titik selesai={selesai} />
                <span className="flex-1 font-semibold">
                  {p.judul}
                  {selesai && <span className="sr-only"> (selesai)</span>}
                </span>
                {p.menit > 0 && <span className="text-base whitespace-nowrap text-redup">{p.menit} menit</span>}
              </Link>
            ) : (
              <div className={`${baris} text-redup`}>
                <Titik selesai={false} />
                <span className="flex-1">{p.judul}</span>
                <span className="text-base whitespace-nowrap">Segera hadir</span>
              </div>
            )}
          </li>
        )
      })}
      <li>
        {quiz ? (
          <Link to={`/quiz/${modul}`} className={`${baris} bg-krem hover:bg-krem-tua`}>
            <Titik selesai={!!hasilQuiz} />
            <span className="flex-1 font-semibold">{quiz.judul}</span>
            <span className="text-base whitespace-nowrap text-redup">
              {hasilQuiz ? `Terbaik ${hasilQuiz.terbaik} dari ${hasilQuiz.total}` : `${quiz.jumlahSoal} soal`}
            </span>
          </Link>
        ) : (
          <div className={`${baris} bg-krem text-redup`}>
            <Titik selesai={false} />
            <span className="flex-1">Quiz</span>
            <span className="text-base">Segera hadir</span>
          </div>
        )}
      </li>
    </ol>
  )
}
