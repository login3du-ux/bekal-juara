import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { BlokIsi } from '../components/lesson/BlokIsi'
import { PdfDrive } from '../components/lesson/Embed'
import { Markdown } from '../components/lesson/Markdown'
import { RuangBelajar } from '../components/lesson/RuangBelajar'
import { gayaTombol } from '../components/ui/gayaTombol'
import { Ikon } from '../components/ui/Ikon'
import { Keadaan } from '../components/ui/Keadaan'
import { bisaDibaca, cariModul, muatIsi, pelajaranModul, pelajaranSiap, quizModul } from '../lib/konten'
import { catatTerakhir, tandai, useProgress } from '../lib/progress'
import { useMuat } from '../lib/useMuat'
import { useSeo } from '../lib/useSeo'
import type { Modul, PelajaranMeta } from '../types/konten'
import TidakDitemukan from './TidakDitemukan'

export default function Belajar() {
  const { modul: slugModul, pelajaran: slug } = useParams()
  const modul = cariModul(slugModul)
  const pelajaran = modul && pelajaranModul(modul.slug).find((p) => p.slug === slug)
  if (!modul || !pelajaran) return <TidakDitemukan />
  return (
    <RuangBelajar modul={modul} aktif={pelajaran.slug}>
      {bisaDibaca(pelajaran) ? (
        <Isi key={pelajaran.slug} modul={modul} pelajaran={pelajaran} />
      ) : (
        <Kosong modul={modul} pelajaran={pelajaran} />
      )}
    </RuangBelajar>
  )
}

function Kosong({ modul, pelajaran }: { modul: Modul; pelajaran: PelajaranMeta }) {
  useSeo(pelajaran.judul, modul.ringkas, true)
  return (
    <Keadaan
      judul={pelajaran.judul}
      aksi={
        <Link to={`/modul/${modul.slug}`} className={gayaTombol.navy}>
          Lihat daftar modul
        </Link>
      }
    >
      Modul ini sedang disiapkan tim. Sementara itu, kamu bisa membaca modul lain yang sudah terbit.
    </Keadaan>
  )
}

/** Tujuan tombol Sebelumnya/Berikutnya. Setelah pelajaran terakhir: quiz, lalu kembali ke modul. */
function tetangga(modul: Modul, slug: string) {
  const siap = pelajaranSiap(modul.slug)
  const i = siap.findIndex((p) => p.slug === slug)
  const alamat = (p: PelajaranMeta) => `/belajar/${modul.slug}/${p.slug}`
  const sebelum = siap[i - 1]
  const sesudah = siap[i + 1]
  return {
    sebelum: sebelum && { ke: alamat(sebelum), label: 'Sebelumnya' },
    sesudah: sesudah
      ? { ke: alamat(sesudah), label: 'Berikutnya' }
      : quizModul(modul.slug)
        ? { ke: `/quiz/${modul.slug}`, label: 'Ke quiz' }
        : { ke: `/modul/${modul.slug}`, label: 'Kembali ke materi' },
  }
}

function Isi({ modul, pelajaran }: { modul: Modul; pelajaran: PelajaranMeta }) {
  useSeo(pelajaran.judul, `${pelajaran.judul}. Bagian dari materi ${modul.judul}: ${modul.ringkas}`)
  const hasil = useMuat(pelajaran.slug, muatIsi)
  const selesai = !!useProgress().selesai[pelajaran.slug]
  const { sebelum, sesudah } = tetangga(modul, pelajaran.slug)

  useEffect(() => catatTerakhir(modul.slug, pelajaran.slug), [modul.slug, pelajaran.slug])

  return (
    <article>
      <h1 className="text-3xl md:text-4xl">{pelajaran.judul}</h1>
      <p className="mt-3 text-base text-redup">
        {[pelajaran.menit > 0 && `${pelajaran.menit} menit`, pelajaran.penulis].filter(Boolean).join(', ')}
      </p>
      {pelajaran.status === 'review' && (
        <p className="mt-4 inline-block rounded-md bg-[#f3e6c4] px-3 py-1 text-base text-[#5c430c]">
          Draf, masih diperiksa tim
        </p>
      )}

      {pelajaran.pdf && (
        <div className="mt-8">
          <PdfDrive link={pelajaran.pdf} judul={`PDF: ${pelajaran.judul}`} />
        </div>
      )}

      <div className={`mt-8 ${hasil.keadaan === 'memuat' ? 'min-h-dvh' : ''}`}>
        {hasil.keadaan === 'memuat' && <p role="status">Memuat modul…</p>}
        {(hasil.keadaan === 'gagal' || (hasil.keadaan === 'siap' && !hasil.data)) && (
          <p role="alert">Isi modul gagal dimuat. Periksa koneksi internetmu, lalu muat ulang halaman ini.</p>
        )}
        {hasil.keadaan === 'siap' && hasil.data && (
          <div className="space-y-8">
            {hasil.data.isi && <Markdown isi={hasil.data.isi} />}
            {hasil.data.blok.map((b, i) => (
              <BlokIsi key={i} blok={b} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 grid gap-3 border-t border-garis pt-7 sm:flex sm:items-center">
        <button
          type="button"
          aria-pressed={selesai}
          onClick={() => tandai(pelajaran.slug, !selesai)}
          className={`${selesai ? gayaTombol.garis : gayaTombol.emas} sm:order-2 sm:mx-auto`}
        >
          {selesai && <Ikon nama="centang" />}
          {selesai ? 'Selesai' : 'Tandai selesai'}
        </button>
        {sebelum && (
          <Link to={sebelum.ke} className={`${gayaTombol.garis} order-last sm:order-1`}>
            <Ikon nama="kiri" /> {sebelum.label}
          </Link>
        )}
        <Link to={sesudah.ke} className={`${gayaTombol.navy} sm:order-3`}>
          {sesudah.label} <Ikon nama="kanan" />
        </Link>
      </div>
    </article>
  )
}
