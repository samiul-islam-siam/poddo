import { Link } from 'react-router-dom'
import { faqs } from '../data/site'

export default function Faq() {
  return (
    <div className="container-x max-w-3xl py-12">
      <h1 className="font-display text-5xl font-bold text-cocoa">Frequently asked questions</h1>
      <div className="mt-8 space-y-3">
        {faqs.map((f, i) => (
          <details key={f.q} className="group rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-cocoa">
              {f.q}
              <span className="text-xl text-terracotta-700 transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-cocoa-light">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-10 text-center text-cocoa-light">
        Still have a question?{' '}
        <Link to="/contact" className="font-semibold text-terracotta-700 underline">
          Contact us
        </Link>
      </p>
    </div>
  )
}
