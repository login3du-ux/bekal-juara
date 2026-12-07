import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { Ikon } from '../ui/Ikon'
import { KolomCari } from '../ui/KolomCari'
import { Wordmark } from './Wordmark'

const MENU = [
  ['/modul', 'Materi'],
  ['/tentang', 'Tentang'],
] as const

export function Navbar() {
  const [terbuka, setTerbuka] = useState(false)
  const [kueri, setKueri] = useState('')
  const navigate = useNavigate()

  const cari = () => {
    setTerbuka(false)
    navigate(`/modul?q=${encodeURIComponent(kueri.trim())}`)
    setKueri('')
  }

  const tautan = MENU.map(([ke, label]) => (
    <NavLink
      key={ke}
      to={ke}
      onClick={() => setTerbuka(false)}
      className={({ isActive }) =>
        `inline-flex min-h-11 items-center border-b-2 px-1 ${isActive ? 'border-emas font-semibold' : 'border-transparent hover:border-garis'}`
      }
    >
      {label}
    </NavLink>
  ))

  return (
    <header className="sticky top-0 z-30 border-b border-garis bg-white">
      <nav aria-label="Utama" className="wadah flex min-h-16 items-center gap-7">
        <Wordmark />
        <div className="ml-auto hidden items-center gap-7 md:flex">
          {tautan}
          <KolomCari label="Cari di situs" nilai={kueri} onUbah={setKueri} onKirim={cari} className="w-60" />
        </div>
        <button
          type="button"
          className="-mr-2.5 ml-auto grid size-11 place-items-center md:hidden"
          aria-expanded={terbuka}
          aria-controls="menu-hp"
          aria-label={terbuka ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setTerbuka(!terbuka)}
        >
          <Ikon nama={terbuka ? 'tutup' : 'menu'} className="size-6" />
        </button>
      </nav>
      <div id="menu-hp" hidden={!terbuka} className="wadah border-t border-garis py-4 md:hidden">
        <KolomCari label="Cari di situs" nilai={kueri} onUbah={setKueri} onKirim={cari} />
        <div className="mt-3 flex flex-col items-start gap-1">{tautan}</div>
      </div>
    </header>
  )
}
