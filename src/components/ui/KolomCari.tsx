import { useId } from 'react'
import { Ikon } from './Ikon'

interface Props {
  label: string
  nilai: string
  onUbah: (nilai: string) => void
  onKirim?: () => void
  className?: string
}

export function KolomCari({ label, nilai, onUbah, onKirim, className = '' }: Props) {
  const id = useId()
  return (
    <form
      role="search"
      aria-label={label}
      className={`relative ${className}`}
      onSubmit={(e) => {
        e.preventDefault()
        onKirim?.()
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Ikon nama="cari" className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-redup" />
      <input
        id={id}
        type="search"
        value={nilai}
        onChange={(e) => onUbah(e.target.value)}
        placeholder="Cari pelajaran"
        className="min-h-11 w-full rounded-lg border border-garis-input bg-white py-2 pr-3 pl-10 text-base placeholder:text-redup"
      />
    </form>
  )
}
