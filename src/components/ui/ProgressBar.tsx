interface Props {
  persen: number
  label: string
  gelap?: boolean
}

export function ProgressBar({ persen, label, gelap = false }: Props) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={persen}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`h-1.5 w-full overflow-hidden rounded-full ${gelap ? 'bg-navy-garis' : 'bg-garis'}`}
    >
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${gelap ? 'bg-emas' : 'bg-emas-tua'}`}
        style={{ width: `${persen}%` }}
      />
    </div>
  )
}
