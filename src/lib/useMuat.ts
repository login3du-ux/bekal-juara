import { startTransition, useEffect, useState } from 'react'

type Hasil<T> = { keadaan: 'memuat' } | { keadaan: 'gagal' } | { keadaan: 'siap'; data: T }

/** Memuat data async per kunci. Hasil untuk kunci lama diabaikan. */
export function useMuat<T>(kunci: string, muat: (kunci: string) => Promise<T>): Hasil<T> {
  const [simpan, setSimpan] = useState<{ kunci: string; hasil: Hasil<T> } | null>(null)

  useEffect(() => {
    let aktif = true
    muat(kunci).then(
      (data) => {
        if (aktif) startTransition(() => setSimpan({ kunci, hasil: { keadaan: 'siap', data } }))
      },
      () => {
        if (aktif) setSimpan({ kunci, hasil: { keadaan: 'gagal' } })
      },
    )
    return () => {
      aktif = false
    }
  }, [kunci, muat])

  return simpan?.kunci === kunci ? simpan.hasil : { keadaan: 'memuat' }
}
