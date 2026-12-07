import { Link, useParams } from 'react-router'
import { RuangBelajar } from '../components/lesson/RuangBelajar'
import { PemainQuiz } from '../components/quiz/PemainQuiz'
import { gayaTombol } from '../components/ui/gayaTombol'
import { Keadaan } from '../components/ui/Keadaan'
import { cariModul, muatQuiz, quizModul } from '../lib/konten'
import { useMuat } from '../lib/useMuat'
import { useSeo } from '../lib/useSeo'
import type { Modul, QuizMeta } from '../types/konten'
import TidakDitemukan from './TidakDitemukan'

export default function HalamanQuiz() {
  const modul = cariModul(useParams().modul)
  if (!modul) return <TidakDitemukan />
  const quiz = quizModul(modul.slug)
  return (
    <RuangBelajar modul={modul} aktif="quiz">
      {quiz ? <Isi key={modul.slug} modul={modul} quiz={quiz} /> : <Kosong modul={modul} />}
    </RuangBelajar>
  )
}

function Kosong({ modul }: { modul: Modul }) {
  useSeo(`Quiz ${modul.judul}`, modul.ringkas, true)
  return (
    <Keadaan
      judul="Quiz materi ini belum tersedia"
      aksi={
        <Link to={`/modul/${modul.slug}`} className={gayaTombol.navy}>
          Kembali ke materi
        </Link>
      }
    >
      Soalnya sedang disiapkan tim.
    </Keadaan>
  )
}

function Isi({ modul, quiz }: { modul: Modul; quiz: QuizMeta }) {
  useSeo(quiz.judul, `Uji pemahamanmu tentang ${modul.judul} lewat ${quiz.jumlahSoal} soal dengan pembahasan.`)
  const hasil = useMuat(modul.slug, muatQuiz)
  return (
    <>
      <h1 className="text-3xl md:text-4xl">{quiz.judul}</h1>
      <div className={`mt-7 ${hasil.keadaan === 'memuat' ? 'min-h-dvh' : ''}`}>
        {hasil.keadaan === 'memuat' && <p role="status">Memuat soal…</p>}
        {(hasil.keadaan === 'gagal' || (hasil.keadaan === 'siap' && !hasil.data)) && (
          <p role="alert">Quiz gagal dimuat. Periksa koneksi internetmu, lalu muat ulang halaman ini.</p>
        )}
        {hasil.keadaan === 'siap' && hasil.data && <PemainQuiz quiz={hasil.data} />}
      </div>
    </>
  )
}
