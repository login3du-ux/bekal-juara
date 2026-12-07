import { Link } from 'react-router'
import { situs } from '../../config'
import { linkKontak } from '../../lib/tautan'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="latar-navy bg-navy-tua text-kabut">
      <div className="wadah flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Wordmark gelap />
          <p className="mt-4">
            Proyek non-komersial, Tugas Besar Agama Islam ITB. Bukan situs resmi ITB. Terbuka untuk siapa saja.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
          <Link className="hover:underline" to="/modul">
            Materi
          </Link>
          <Link className="hover:underline" to="/tentang">
            Tentang
          </Link>
          {situs.kontak.map((k) => {
            const href = linkKontak(k.link)
            return href ? (
              <a key={k.label} className="hover:underline" href={href} rel="noreferrer">
                {k.label}
              </a>
            ) : null
          })}
          <Link className="hover:underline" to="/admin">
            Admin materi
          </Link>
        </nav>
      </div>
    </footer>
  )
}
