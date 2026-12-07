import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

interface Props {
  label: string
  isi: { nama: string; panel: ReactNode }[]
}

export function Tab({ label, isi }: Props) {
  const [aktif, setAktif] = useState(0)
  const id = useId()
  const tombol = useRef<(HTMLButtonElement | null)[]>([])

  const pindah = (e: KeyboardEvent) => {
    const tujuan = { ArrowRight: aktif + 1, ArrowLeft: aktif - 1, Home: 0, End: isi.length - 1 }[e.key]
    if (tujuan === undefined) return
    e.preventDefault()
    const berikut = (tujuan + isi.length) % isi.length
    setAktif(berikut)
    tombol.current[berikut]?.focus()
  }

  return (
    <>
      <div className="overflow-x-auto border-b border-garis">
        <div role="tablist" aria-label={label} className="flex gap-6">
          {isi.map((t, i) => (
            <button
              key={t.nama}
              ref={(el) => {
                tombol.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === aktif}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === aktif ? 0 : -1}
              onClick={() => setAktif(i)}
              onKeyDown={pindah}
              className={`min-h-12 border-b-2 whitespace-nowrap ${i === aktif ? 'border-emas font-semibold' : 'border-transparent text-redup hover:text-navy'}`}
            >
              {t.nama}
            </button>
          ))}
        </div>
      </div>
      {isi.map((t, i) => (
        <div
          key={t.nama}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== aktif}
          className="pt-8"
        >
          {t.panel}
        </div>
      ))}
    </>
  )
}
