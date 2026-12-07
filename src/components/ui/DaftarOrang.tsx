import type { Penyusun } from '../../types/konten'

const inisial = (nama: string) =>
  nama
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0].toUpperCase())
    .join('')

export function DaftarOrang({ orang }: { orang: Penyusun[] }) {
  if (!orang.length) return <p className="text-redup">Daftarnya sedang dilengkapi.</p>
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {orang.map((o, i) => (
        <li key={`${o.nama}-${i}`} className="kartu flex gap-4 p-5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-navy font-serif text-emas-terang"
          >
            {o.nama.startsWith('[') ? '?' : inisial(o.nama)}
          </span>
          <div className="min-w-0">
            <p className="font-semibold">{o.nama}</p>
            <p className="text-base text-redup">{o.peran}</p>
            {o.bio && <p className="mt-2 text-base">{o.bio}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
