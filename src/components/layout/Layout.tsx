import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Memuat } from '../ui/Keadaan'
import { BatasGalat } from './BatasGalat'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const pathLama = useRef(pathname)

  useEffect(() => {
    if (pathLama.current === pathname) return
    pathLama.current = pathname
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Tombol, bukan link #id, karena alamat hash dipakai router. */}
      <button
        type="button"
        onClick={() => main.current?.focus()}
        className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:m-3 focus:bg-navy focus:px-4 focus:py-2 focus:text-krem"
      >
        Langsung ke isi
      </button>
      <Navbar />
      <main ref={main} tabIndex={-1} className="flex-1">
        <BatasGalat key={pathname}>
          <Suspense fallback={<Memuat />}>
            <Outlet />
          </Suspense>
        </BatasGalat>
      </main>
      <Footer />
    </div>
  )
}
