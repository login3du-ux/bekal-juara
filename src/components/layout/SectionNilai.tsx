import { situs } from '../../config'

/** Dalil diisi tim lewat situs.json. Jangan isi tanpa sumber yang sudah diverifikasi. */
export function SectionNilai() {
  const { judul, isi, dalil, sumber } = situs.nilai
  return (
    <section aria-labelledby="judul-nilai" className="latar-navy bg-navy text-krem">
      <div className="wadah py-16 md:py-20">
        <div className="max-w-3xl border-l-2 border-emas pl-6 md:pl-9">
          <h2 id="judul-nilai" className="text-3xl md:text-4xl">
            {judul}
          </h2>
          <p className="mt-5 text-lg text-kabut">{isi}</p>
          {dalil && (
            <blockquote className="mt-7 font-serif text-xl text-emas-terang">
              <p>{dalil}</p>
              {sumber && <footer className="mt-2 font-sans text-base text-kabut">{sumber}</footer>}
            </blockquote>
          )}
        </div>
      </div>
    </section>
  )
}
