import type { ReactNode } from 'react'
import { gayaTombol } from '../components/ui/gayaTombol'
import { Ikon } from '../components/ui/Ikon'
import { LabelStatus } from '../components/ui/LabelStatus'
import { editorTersambung, linkBaru, linkEdit, linkEditor, linkSitus } from '../lib/editor'
import { pelajaranModul, semuaModul, semuaPelajaran, semuaQuiz } from '../lib/konten'
import { useSeo } from '../lib/useSeo'
import type { Status } from '../types/konten'

const PANDUAN = [
  [
    'Masuk',
    'Buka undangan di emailmu sekali. Setelah itu klik "Masuk ke editor", tulis emailmu, lalu masukkan kode yang dikirim.',
  ],
  [
    'Tempel link PDF',
    'Buka modulnya, tempel link Google Drive, lalu simpan. File di Drive harus "Siapa saja yang memiliki link".',
  ],
  ['Tempel link video', 'Buka materinya, tempel link YouTube (boleh unlisted) yang membahas seluruh materi, lalu simpan.'],
  ['Tunggu terbit', 'Situs diperbarui otomatis beberapa menit setelah disimpan.'],
] as const

const TAUTAN = [
  ['Tambah modul', linkBaru('pelajaran')],
  ['Tambah quiz', linkBaru('quiz')],
  ['Pengaturan situs', linkSitus],
] as const

function Baris({ judul, status, link }: { judul: string; status: Status; link: string }) {
  return (
    <li className="flex items-center gap-4 px-5 py-3">
      <span className="min-w-0 flex-1">{judul}</span>
      <LabelStatus status={status} />
      {editorTersambung && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Edit ${judul}`}
          className="-mr-2 grid size-11 place-items-center rounded-lg hover:bg-krem-tua"
        >
          <Ikon nama="pensil" />
        </a>
      )}
    </li>
  )
}

function Papan({ judul, link, children }: { judul: string; link?: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl">
        {link ? (
          <a href={link} target="_blank" rel="noreferrer" className="hover:underline">
            {judul} <span className="sr-only">(edit materi)</span>
          </a>
        ) : (
          judul
        )}
      </h2>
      <ul className="kartu divide-y divide-garis">{children}</ul>
    </section>
  )
}

function Masuk() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {TAUTAN.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="tautan">
          {label}
        </a>
      ))}
      <a href={linkEditor} target="_blank" rel="noreferrer" className={gayaTombol.emas}>
        Masuk ke editor <Ikon nama="keluar" />
      </a>
    </div>
  )
}

export default function Admin() {
  useSeo('Dapur materi', 'Papan status materi untuk tim penyusun.', true)
  const terbit = semuaPelajaran.filter((p) => p.status === 'terbit').length

  return (
    <div className="wadah py-12 md:py-16">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl">Dapur materi</h1>
          <p className="mt-3 text-redup">
            Papan status untuk tim penyusun. {terbit} dari {semuaPelajaran.length} modul sudah terbit.
          </p>
        </div>
        {editorTersambung ? (
          <Masuk />
        ) : (
          <p className="border-l-2 border-emas pl-4">
            Editor belum tersambung. Tersambung otomatis setelah situs terbit lewat GitHub.
          </p>
        )}
      </div>

      <ol className="mt-10 grid gap-x-8 gap-y-6 border-y border-garis py-8 sm:grid-cols-2 lg:grid-cols-4">
        {PANDUAN.map(([judul, isi], i) => (
          <li key={judul}>
            <p className="font-serif text-lg font-medium">
              {i + 1}. {judul}
            </p>
            <p className="mt-1 text-base text-redup">{isi}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {semuaModul.map((m, i) => {
          const quiz = semuaQuiz.find((q) => q.modul === m.slug)
          return (
            <Papan
              key={m.slug}
              judul={`Materi ${i + 1}: ${m.judul}`}
              link={editorTersambung ? linkEdit('modul', `${m.slug}.md`) : undefined}
            >
              <Baris judul="Video pembahasan materi" status={m.video ? 'terbit' : 'kosong'} link={linkEdit('modul', `${m.slug}.md`)} />
              {pelajaranModul(m.slug).map((p, j) => (
                <Baris
                  key={p.slug}
                  judul={`${j + 1}. ${p.judul}${p.pdf ? ' (PDF terpasang)' : ''}`}
                  status={p.status}
                  link={linkEdit('pelajaran', `${p.slug}.md`)}
                />
              ))}
              {quiz ? (
                <Baris judul={quiz.judul} status={quiz.status} link={linkEdit('quiz', `${quiz.slug}.json`)} />
              ) : (
                <li className="flex items-center gap-4 px-5 py-3 text-redup">
                  <span className="flex-1">Quiz</span>
                  Belum dibuat
                </li>
              )}
            </Papan>
          )
        })}
      </div>
    </div>
  )
}
