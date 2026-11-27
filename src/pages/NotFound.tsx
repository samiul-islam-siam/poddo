import { Link } from 'react-router-dom'
import { LotusMark } from '../components/Lotus'

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <LotusMark className="mx-auto h-16 w-16 text-dusty-300" />
      <h1 className="mt-4 font-display text-5xl font-bold text-cocoa">Page not found</h1>
      <p className="mt-2 text-cocoa-light">This petal drifted away. Let&apos;s get you back.</p>
      <Link to="/" className="btn-primary mt-8">
        Go home
      </Link>
    </div>
  )
}
