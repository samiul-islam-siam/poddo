import { Link, useParams } from 'react-router-dom'
import { policies } from '../data/site'
import NotFound from './NotFound'

export default function Policy() {
  const { kind = '' } = useParams()
  const policy = policies[kind]
  if (!policy) return <NotFound />

  return (
    <div className="container-x max-w-3xl py-12">
      <nav className="flex flex-wrap gap-2" aria-label="Policies">
        {Object.entries(policies).map(([k, p]) => (
          <Link
            key={k}
            to={`/policies/${k}`}
            className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${
              k === kind ? 'bg-cocoa text-white ring-cocoa' : 'bg-white ring-cocoa/10'
            }`}
          >
            {p.title}
          </Link>
        ))}
      </nav>
      <h1 className="mt-8 font-display text-5xl font-bold text-cocoa">{policy.title}</h1>
      <div className="mt-8 space-y-6">
        {policy.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-semibold text-cocoa">{s.heading}</h2>
            <p className="mt-1 text-cocoa-light">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
