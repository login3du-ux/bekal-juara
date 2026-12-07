import { Link } from 'react-router'
import { situs } from '../../config'

/** Logo: kata terakhir nama situs diberi garis emas. */
export function Wordmark({ gelap = false }: { gelap?: boolean }) {
  const kata = situs.nama.split(' ')
  const akhir = kata.pop()
  return (
    <Link to="/" className={`font-serif text-xl ${gelap ? 'text-krem' : 'text-navy'}`}>
      {kata.join(' ')}{' '}
      <span className="border-b-2 border-emas font-medium">{akhir}</span>
    </Link>
  )
}
