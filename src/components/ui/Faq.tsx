import type { TanyaJawab } from '../../types/konten'
import { Ikon } from './Ikon'

export function Faq({ daftar }: { daftar: TanyaJawab[] }) {
  return (
    <div className="max-w-3xl border-t border-garis">
      {daftar.map((f) => (
        <details key={f.tanya} className="group border-b border-garis">
          <summary className="flex list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
            {f.tanya}
            <Ikon nama="bawah" className="size-5 text-emas-tua transition-transform group-open:rotate-180" />
          </summary>
          <p className="max-w-2xl pb-5 text-redup">{f.jawab}</p>
        </details>
      ))}
    </div>
  )
}
