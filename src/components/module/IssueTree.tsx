import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { semuaModul } from '../../lib/konten'

/** Elemen khas beranda: satu pertanyaan bercabang ke setiap modul. */
export function IssueTree() {
  return (
    <div className="pohon">
      <p className="rounded-xl bg-krem px-5 py-5 font-serif text-xl leading-snug text-navy sm:text-center">
        Bagaimana cara menang lomba?
      </p>
      <ul className="pohon-cabang">
        {semuaModul.map((m, i) => (
          <li key={m.slug} style={{ '--tunda': `${i * 110}ms` } as CSSProperties}>
            <Link
              to={`/modul/${m.slug}`}
              className="animate-muncul flex min-h-13 items-center rounded-xl border border-emas/60 bg-navy-muda px-4 py-2.5 text-krem transition-colors hover:border-emas hover:bg-navy-garis"
            >
              {m.cabang}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
