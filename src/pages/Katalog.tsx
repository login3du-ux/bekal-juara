import { useSearchParams } from 'react-router'
import { GridModul } from '../components/module/KartuModul'
import { gayaTombol } from '../components/ui/gayaTombol'
import { KolomCari } from '../components/ui/KolomCari'
import { cari } from '../lib/konten'
import { useSeo } from '../lib/useSeo'

export default function Katalog() {
  const [param, setParam] = useSearchParams()
  const kueri = param.get('q') ?? ''
  const hasil = cari(kueri)
  useSeo('Katalog materi', 'Semua materi belajar BCC dan BPC: analisis kasus, framework, deck, dan strategi tim.')

  const ubah = (q: string) => setParam(q ? { q } : {}, { replace: true })

  return (
    <div className="wadah py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl">Materi</h1>
      <p className="mt-4 max-w-xl text-redup">
        Empat langkah dari membaca kasus sampai tampil di final. Ikuti urutannya kalau baru mulai.
      </p>
      <KolomCari label="Saring materi atau modul" nilai={kueri} onUbah={ubah} className="mt-8 max-w-md" />
      <p role="status" className="mt-4 min-h-7 text-base text-redup">
        {kueri.trim() && `${hasil.length} materi cocok dengan "${kueri.trim()}"`}
      </p>
      <h2 className="sr-only">Daftar materi</h2>
      <div className="mt-4">
        {hasil.length ? (
          <GridModul isi={hasil} />
        ) : (
          <div className="kartu p-8">
            <p className="font-serif text-xl">Belum ada materi tentang itu</p>
            <p className="mt-2 text-redup">Coba kata yang lebih umum, misalnya "kasus", "deck", atau "juri".</p>
            <button type="button" className={`${gayaTombol.garis} mt-5`} onClick={() => ubah('')}>
              Tampilkan semua materi
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
