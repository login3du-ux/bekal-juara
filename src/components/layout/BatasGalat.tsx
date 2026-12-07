import { Component, type ReactNode } from 'react'
import { gayaTombol } from '../ui/gayaTombol'
import { Keadaan } from '../ui/Keadaan'

/** Menangkap galat halaman, mis. file gagal diunduh karena koneksi putus. */
export class BatasGalat extends Component<{ children: ReactNode }, { galat: boolean }> {
  state = { galat: false }

  static getDerivedStateFromError() {
    return { galat: true }
  }

  render() {
    if (!this.state.galat) return this.props.children
    return (
      <div className="wadah py-20">
        <Keadaan
          judul="Halaman ini gagal dimuat"
          aksi={
            <button type="button" className={gayaTombol.navy} onClick={() => window.location.reload()}>
              Muat ulang
            </button>
          }
        >
          Periksa koneksi internetmu, lalu muat ulang. Progress belajarmu tetap aman.
        </Keadaan>
      </div>
    )
  }
}
