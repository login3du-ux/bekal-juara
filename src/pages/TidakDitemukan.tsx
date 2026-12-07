import { Link } from 'react-router'
import { gayaTombol } from '../components/ui/gayaTombol'
import { Keadaan } from '../components/ui/Keadaan'
import { useSeo } from '../lib/useSeo'

export default function TidakDitemukan() {
  useSeo('Halaman tidak ditemukan', undefined, true)
  return (
    <div className="wadah py-20 md:py-28">
      <Keadaan
        judul="Halaman ini tidak ditemukan"
        aksi={
          <>
            <Link to="/modul" className={gayaTombol.navy}>
              Lihat semua materi
            </Link>
            <Link to="/" className={gayaTombol.garis}>
              Ke beranda
            </Link>
          </>
        }
      >
        Alamatnya mungkin salah ketik, atau materinya sudah dipindahkan.
      </Keadaan>
    </div>
  )
}
