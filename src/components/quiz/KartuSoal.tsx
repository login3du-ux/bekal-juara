import type { Soal } from '../../types/konten'
import { Ikon } from '../ui/Ikon'

interface Props {
  soal: Soal
  dipilih: number | null
  onPilih: (indeks: number) => void
}

const HURUF = 'ABCDEFGH'

function gaya(terjawab: boolean, benar: boolean, dipilih: boolean) {
  if (!terjawab) return 'border-garis-input bg-white hover:border-navy hover:bg-krem-tua'
  if (benar) return 'border-benar bg-benar-bg'
  return dipilih ? 'border-salah bg-salah-bg' : 'border-garis bg-white text-redup'
}

export function KartuSoal({ soal, dipilih, onPilih }: Props) {
  const terjawab = dipilih !== null
  const tepat = terjawab && soal.pilihan[dipilih].benar

  return (
    <div>
      <h2 id="pertanyaan" tabIndex={-1} className="text-2xl outline-none">
        {soal.pertanyaan}
      </h2>
      <ul aria-labelledby="pertanyaan" className="mt-6 space-y-3">
        {soal.pilihan.map((p, i) => (
          <li key={i}>
            <button
              type="button"
              aria-disabled={terjawab}
              aria-pressed={dipilih === i}
              onClick={() => !terjawab && onPilih(i)}
              className={`flex min-h-12 w-full items-center gap-4 rounded-xl border px-5 py-3 text-left transition-colors ${gaya(terjawab, p.benar, dipilih === i)} ${terjawab ? 'cursor-default' : ''}`}
            >
              <span aria-hidden="true" className="font-serif">
                {HURUF[i]}
              </span>
              <span className="flex-1">{p.teks}</span>
              {terjawab && p.benar && (
                <>
                  <Ikon nama="centang" className="size-5 text-benar" />
                  <span className="sr-only">(jawaban benar)</span>
                </>
              )}
              {terjawab && !p.benar && dipilih === i && (
                <>
                  <Ikon nama="silang" className="size-5 text-salah" />
                  <span className="sr-only">(jawabanmu, kurang tepat)</span>
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
      <div role="status" className="mt-6">
        {terjawab && (
          <p className="border-l-2 border-emas pl-5">
            <strong className={`font-semibold ${tepat ? 'text-benar' : 'text-salah'}`}>
              {tepat ? 'Benar.' : 'Belum tepat.'}
            </strong>{' '}
            {soal.penjelasan}
          </p>
        )}
      </div>
    </div>
  )
}
