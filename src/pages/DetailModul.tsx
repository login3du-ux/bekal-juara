import { Link, useParams } from 'react-router'
import { Video } from '../components/lesson/Embed'
import { Markdown } from '../components/lesson/Markdown'
import { Silabus } from '../components/module/Silabus'
import { DaftarOrang } from '../components/ui/DaftarOrang'
import { Faq } from '../components/ui/Faq'
import { gayaTombol } from '../components/ui/gayaTombol'
import { Ikon } from '../components/ui/Ikon'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Tab } from '../components/ui/Tab'
import { situs } from '../config'
import { cariModul, nomorModul, pelajaranModul, quizModul, totalMenit } from '../lib/konten'
import { ringkasModul, useProgress } from '../lib/progress'
import { useSeo } from '../lib/useSeo'
import type { Modul } from '../types/konten'
import TidakDitemukan from './TidakDitemukan'

export default function DetailModul() {
  const modul = cariModul(useParams().modul)
  return modul ? <Isi modul={modul} /> : <TidakDitemukan />
}

function Isi({ modul }: { modul: Modul }) {
  useSeo(modul.judul, modul.ringkas)
  const r = ringkasModul(useProgress(), modul.slug)
  const daftar = pelajaranModul(modul.slug)
  const quiz = quizModul(modul.slug)

  const tentang = (
    <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
      <Markdown isi={modul.deskripsi} />
      {modul.tujuan.length > 0 && (
        <div className="kartu self-start p-6">
          <h2 className="text-xl">Setelah materi ini kamu bisa</h2>
          <ul className="mt-4 space-y-3">
            {modul.tujuan.map((t) => (
              <li key={t} className="flex gap-3">
                <Ikon nama="centang" className="mt-1 size-5 text-emas-tua" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )

  return (
    <>
      <div className="latar-navy bg-navy text-krem">
        <div className="wadah py-12 md:py-16">
          <nav aria-label="Remah roti" className="text-base text-kabut">
            <Link to="/modul" className="hover:underline">
              Materi
            </Link>{' '}
            / Materi {nomorModul(modul.slug)}
          </nav>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-5xl">{modul.judul}</h1>
          <p className="mt-4 max-w-2xl text-lg text-kabut">{modul.ringkas}</p>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-kabut">
            <li className="flex items-center gap-2">
              <Ikon nama="buku" /> {daftar.length} modul
            </li>
            <li className="flex items-center gap-2">
              <Ikon nama="jam" /> sekitar {totalMenit(daftar)} menit
            </li>
            {quiz && (
              <li className="flex items-center gap-2">
                <Ikon nama="tanya" /> {quiz.jumlahSoal} soal quiz
              </li>
            )}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            {r.tujuan ? (
              <Link to={r.tujuan.ke} className={gayaTombol.emas}>
                {r.tujuan.label}
              </Link>
            ) : (
              <p className="border-l-2 border-emas pl-4">Materi ini sedang disusun tim. Daftar modulnya sudah bisa dilihat.</p>
            )}
            {r.sudahMulai && (
              <div className="w-56">
                <p className="mb-2 text-base">
                  {r.jumlahSelesai} dari {r.jumlah} modul selesai
                </p>
                <ProgressBar persen={r.persen} label={`Progress ${modul.judul}`} gelap />
              </div>
            )}
          </div>
        </div>
      </div>
      <section aria-labelledby="judul-video" className="wadah pt-10">
        <h2 id="judul-video" className="mb-4 text-2xl">
          Video pembahasan materi
        </h2>
        {modul.video ? (
          <div className="max-w-3xl">
            <Video key={modul.slug} link={modul.video} judul={`Pembahasan ${modul.judul}`} />
          </div>
        ) : (
          <p className="border-l-2 border-emas pl-4 text-redup">Videonya sedang disiapkan.</p>
        )}
      </section>
      <div className="wadah py-8 pb-20">
        <Tab
          key={modul.slug}
          label="Informasi materi"
          isi={[
            { nama: 'Tentang', panel: tentang },
            { nama: 'Silabus', panel: <Silabus modul={modul.slug} /> },
            { nama: 'Mentor dan penyusun', panel: <DaftarOrang orang={[...modul.penyusun, ...situs.mentor]} /> },
            { nama: 'FAQ', panel: <Faq daftar={[...modul.faq, ...situs.faq]} /> },
          ]}
        />
      </div>
    </>
  )
}
