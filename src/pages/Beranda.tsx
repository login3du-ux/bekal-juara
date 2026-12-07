import { Link } from 'react-router'
import { SectionNilai } from '../components/layout/SectionNilai'
import { IssueTree } from '../components/module/IssueTree'
import { GridModul } from '../components/module/KartuModul'
import { Faq } from '../components/ui/Faq'
import { gayaTombol } from '../components/ui/gayaTombol'
import { situs } from '../config'
import { semuaModul } from '../lib/konten'
import { ringkasModul, useProgress } from '../lib/progress'
import { useSeo } from '../lib/useSeo'

const ALASAN = [
  ['Langsung bisa dipakai', 'Contoh kasus, template, dan quiz di tiap materi, supaya yang dibaca bisa langsung dilatih.'],
  ['Mulai dari nol', 'Setiap istilah dijelaskan. Tidak perlu latar belakang bisnis atau pengalaman lomba.'],
  ['Tanpa akun, tanpa iklan', 'Buka dan belajar. Progress tersimpan di browser kamu sendiri, tidak dilacak siapa pun.'],
] as const

export default function Beranda() {
  useSeo()
  const progress = useProgress()
  const ringkasan = semuaModul.map((m) => ringkasModul(progress, m.slug))
  const berjalan = ringkasan.find((r) => r.sudahMulai && !r.tuntas && r.tujuan)
  const tujuan = berjalan?.tujuan ?? ringkasan.find((r) => r.tujuan)?.tujuan

  return (
    <>
      <section className="latar-navy bg-navy text-krem">
        <div className="wadah grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="text-4xl leading-[1.1] md:text-5xl lg:text-[3.4rem]">
              Dari bingung baca kasus sampai yakin di depan juri.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-kabut">{situs.tagline}. Tanpa akun, mulai dari nol.</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to={tujuan?.ke ?? '/modul'} className={gayaTombol.emas}>
                {berjalan ? 'Lanjutkan belajar' : 'Mulai Belajar'}
              </Link>
              <Link to="/modul" className="tautan inline-flex min-h-11 items-center hover:decoration-krem">
                Lihat semua materi
              </Link>
            </div>
          </div>
          <IssueTree />
        </div>
      </section>

      <section aria-labelledby="judul-modul" className="wadah py-16 md:py-24">
        <h2 id="judul-modul" className="mb-8 text-3xl md:text-4xl">
          Belajar berurutan, atau pilih yang kamu butuhkan
        </h2>
        <GridModul isi={semuaModul.map((modul) => ({ modul }))} />
      </section>

      <section aria-labelledby="judul-alasan" className="border-y border-garis bg-white">
        <div className="wadah py-16 md:py-20">
          <h2 id="judul-alasan" className="text-3xl md:text-4xl">
            Kenapa belajar di sini
          </h2>
          <dl className="mt-9 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {ALASAN.map(([judul, isi]) => (
              <div key={judul}>
                <dt className="font-serif text-xl font-medium">{judul}</dt>
                <dd className="mt-2 text-redup">{isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SectionNilai />

      {situs.faq.length > 0 && (
        <section aria-labelledby="judul-faq" className="wadah py-16 md:py-24">
          <h2 id="judul-faq" className="mb-7 text-3xl md:text-4xl">
            Pertanyaan umum
          </h2>
          <Faq daftar={situs.faq} />
        </section>
      )}
    </>
  )
}
