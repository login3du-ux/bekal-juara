import ReactMarkdown, { type Components } from 'react-markdown'
import { Link } from 'react-router'
import remarkGfm from 'remark-gfm'
import { alamatMedia, linkKontak } from '../../lib/tautan'

const komponen: Components = {
  // Judul halaman adalah satu-satunya h1.
  h1: ({ children }) => <h2>{children}</h2>,
  a: ({ href = '', children }) => {
    if (href.startsWith('#/')) return <Link to={href.slice(1)}>{children}</Link>
    if (href.startsWith('#')) return <>{children}</>
    const alamat = /^\/?(public\/)?media\//.test(href) ? alamatMedia(href) : linkKontak(href)
    return alamat ? (
      <a href={alamat} target="_blank" rel="noreferrer">
        {children}
      </a>
    ) : (
      <>{children}</>
    )
  },
  th: ({ children }) => (children ? <th scope="col">{children}</th> : <td />),
  img: ({ src, alt = '' }) => {
    const alamat = typeof src === 'string' ? alamatMedia(src) : ''
    return alamat ? <img src={alamat} alt={alt} loading="lazy" decoding="async" /> : null
  },
  table: ({ children }) => (
    // Tabel lebar bisa digeser di HP, termasuk dengan keyboard.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className="overflow-x-auto" role="region" aria-label="Tabel" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
}

const PLUGIN = [remarkGfm]

/** HTML mentah (termasuk komentar REVIEW) tidak ditampilkan. */
export function Markdown({ isi, className = 'prosa' }: { isi: string; className?: string }) {
  return (
    <div className={className}>
      <ReactMarkdown remarkPlugins={PLUGIN} components={komponen} skipHtml>
        {isi}
      </ReactMarkdown>
    </div>
  )
}
