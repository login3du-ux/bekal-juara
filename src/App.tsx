import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import Beranda from './pages/Beranda'

const Katalog = lazy(() => import('./pages/Katalog'))
const DetailModul = lazy(() => import('./pages/DetailModul'))
const Belajar = lazy(() => import('./pages/Belajar'))
const HalamanQuiz = lazy(() => import('./pages/HalamanQuiz'))
const Tentang = lazy(() => import('./pages/Tentang'))
const Admin = lazy(() => import('./pages/Admin'))
const TidakDitemukan = lazy(() => import('./pages/TidakDitemukan'))

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Beranda />} />
        <Route path="modul" element={<Katalog />} />
        <Route path="modul/:modul" element={<DetailModul />} />
        <Route path="belajar/:modul/:pelajaran" element={<Belajar />} />
        <Route path="quiz/:modul" element={<HalamanQuiz />} />
        <Route path="tentang" element={<Tentang />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<TidakDitemukan />} />
      </Route>
    </Routes>
  )
}
