import type { ReactNode } from 'react'

/** Tampilan untuk halaman kosong, tidak ditemukan, atau gagal dimuat. */
export function Keadaan({ judul, children, aksi }: { judul: string; children: ReactNode; aksi?: ReactNode }) {
  return (
    <div className="border-l-2 border-emas py-2 pl-6">
      <h1 className="text-3xl">{judul}</h1>
      <div className="mt-3 max-w-xl text-redup">{children}</div>
      {aksi && <div className="mt-6 flex flex-wrap gap-3">{aksi}</div>}
    </div>
  )
}

export function Memuat() {
  return (
    <p role="status" className="wadah min-h-dvh py-24 text-redup">
      Memuat…
    </p>
  )
}
