import { SectionNilai } from '../components/layout/SectionNilai'
import { DaftarOrang } from '../components/ui/DaftarOrang'
import { situs } from '../config'
import { linkKontak } from '../lib/tautan'
import { useSeo } from '../lib/useSeo'

export default function Tentang() {
  useSeo('Tentang', `Tujuan proyek ${situs.nama}, tim penyusun, dan cara menghubungi kami.`)
  const kontak = situs.kontak.flatMap((k) => {
    const href = linkKontak(k.link)
    return href ? [{ label: k.label, href }] : []
  })

  return (
    <>
      <div className="wadah py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl">Tentang {situs.nama}</h1>
        <div className="prosa mt-7 text-lg">
          <p>
            Banyak pelajar ingin ikut lomba bisnis tetapi tidak tahu harus mulai dari mana. Cara membaca kasus, menyusun
            deck, dan menghadapi juri biasanya dipelajari dari senior, dan tidak semua orang punya senior yang bisa
            ditanya.
          </p>
          <p>
            {situs.nama} mengumpulkan pelajaran itu di satu tempat, dalam bahasa yang mudah diikuti, untuk siapa saja. Tidak
            ada biaya, akun, iklan, atau pelacakan.
          </p>
        </div>
      </div>
      <SectionNilai />
      <div className="wadah space-y-16 py-16 md:py-20">
        <section aria-labelledby="judul-tim">
          <h2 id="judul-tim" className="mb-7 text-3xl">
            Tim penyusun
          </h2>
          <DaftarOrang orang={situs.tim} />
        </section>
        <section aria-labelledby="judul-mentor">
          <h2 id="judul-mentor" className="mb-7 text-3xl">
            Mentor
          </h2>
          <DaftarOrang orang={situs.mentor} />
        </section>
        <section aria-labelledby="judul-kontak">
          <h2 id="judul-kontak" className="mb-4 text-3xl">
            Kontak
          </h2>
          {kontak.length ? (
            <ul className="space-y-2">
              {kontak.map((k) => (
                <li key={k.label}>
                  <a className="tautan" href={k.href} rel="noreferrer">
                    {k.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-redup">[TODO: isi kontak tim]</p>
          )}
        </section>
      </div>
    </>
  )
}
