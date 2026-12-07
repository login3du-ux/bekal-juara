import type { Status } from '../../types/konten'

const TAMPILAN: Record<Status, [string, string]> = {
  kosong: ['Belum diisi', 'bg-kabut text-navy'],
  review: ['Perlu review', 'bg-[#f3e6c4] text-[#5c430c]'],
  terbit: ['Terbit', 'bg-benar-bg text-benar'],
}

export function LabelStatus({ status }: { status: Status }) {
  const [label, warna] = TAMPILAN[status]
  return <span className={`rounded-md px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap ${warna}`}>{label}</span>
}
