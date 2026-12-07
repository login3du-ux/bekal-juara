const JALUR = {
  cari: 'M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM20 20l-4-4',
  menu: 'M4 7h16M4 12h16M4 17h16',
  tutup: 'M6 6l12 12M18 6 6 18',
  centang: 'M5 12.5l4.5 4.5L19 7.5',
  silang: 'M7 7l10 10M17 7 7 17',
  bawah: 'M6 9l6 6 6-6',
  kanan: 'M5 12h14M13 6l6 6-6 6',
  kiri: 'M19 12H5M11 6l-6 6 6 6',
  putar: 'M8 5v14l11-7z',
  dokumen: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  unduh: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  keluar: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  jam: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM12 8v4l3 2',
  buku: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2ZM12 6v14',
  tanya: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16ZM9.8 9.8a2.2 2.2 0 1 1 3.2 2c-.7.4-1 .9-1 1.7M12 16v.01',
  pensil: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
} as const

export type NamaIkon = keyof typeof JALUR

export function Ikon({ nama, className = 'size-5' }: { nama: NamaIkon; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={JALUR[nama]} />
    </svg>
  )
}
