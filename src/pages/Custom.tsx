import { useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { useSearchParams } from 'react-router-dom'
import { getProduct } from '../data/products'
import { site } from '../data/site'
import { whatsappLink } from '../lib/utils'

const types = ['Saree', 'Panjabi', 'Kurti', 'Kameez & Orna', 'Saree–Panjabi combo']
const fabrics = ['Organza', 'Silk', 'Half-silk', 'Cotton', 'Not sure — suggest one']
const styles = ['Hand-painted', 'Block-printed', 'Both']

export default function Custom() {
  const [params] = useSearchParams()
  const ref = getProduct(params.get('ref') ?? '')
  const [type, setType] = useState(types.includes(params.get('type') ?? '') ? params.get('type')! : types[0])
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const lines = [
      'Hi Poddo! I would like a custom piece 🎨',
      `• Type: ${type}`,
      `• Fabric: ${d.fabric}`,
      `• Style: ${d.style}`,
      d.colour && `• Colours: ${d.colour}`,
      d.size && `• Size / measurements: ${d.size}`,
      d.occasion && `• Occasion / needed by: ${d.occasion}`,
      d.budget && `• Budget: ৳${d.budget}`,
      ref && `• Inspired by: ${ref.name} (${ref.nameBn})`,
      `• Design idea: ${d.idea}`,
      `— ${d.name}, ${d.phone}`,
    ]
    window.open(whatsappLink(lines.filter(Boolean).join('\n')), '_blank', 'noreferrer')
    setSent(true)
  }

  return (
    <div>
      <section className="bg-terracotta-700 text-ivory">
        <div className="container-x grid items-center gap-8 py-14 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-script text-3xl text-gold-100">Your choice, our brushstrokes</p>
            <h1 className="mt-2 font-display text-5xl font-bold sm:text-6xl">Customise your piece</h1>
            <p className="mt-4 max-w-xl text-ivory/85">
              Any colour, any size, any design. Tell us your story — a flower from your mother’s garden, your favourite festival colours, a
              matching pair for two — and we will sketch and paint it by hand.
            </p>
            <ol className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
              {['Share your idea', 'We sketch & quote', `Pay ${Math.round(site.premiumAdvanceRate * 100)}% advance, we paint`].map((s, i) => (
                <li key={s} className="rounded-xl bg-ivory/10 p-3">
                  <span className="font-display text-2xl font-bold text-gold-100">{i + 1}</span> {s}
                </li>
              ))}
            </ol>
          </div>
          <img src="/images/process/1.jpg" alt="Poddo sketchbook with a peacock design" className="hidden aspect-4/5 w-full rounded-3xl object-cover md:block" />
        </div>
      </section>

      <div className="container-x max-w-3xl py-12">
        <form onSubmit={onSubmit} className="space-y-6 rounded-3xl bg-white/70 p-6 ring-1 ring-cocoa/10 sm:p-8">
          {ref && (
            <p className="rounded-xl bg-gold-100 p-3 text-sm text-gold-700">
              Inspired by <strong>{ref.name} ({ref.nameBn})</strong> — tell us what you’d change.
            </p>
          )}
          <fieldset>
            <legend className="text-sm font-semibold text-cocoa">What would you like?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {types.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setType(t)}
                  aria-pressed={type === t}
                  className={`rounded-full px-4 py-2 text-sm font-medium ring-1 ${type === t ? 'bg-cocoa text-ivory ring-cocoa' : 'bg-white ring-cocoa/20'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Fabric" name="fabric" options={fabrics} />
            <Select label="Style" name="style" options={styles} />
            <Input label="Colours you love" name="colour" placeholder="e.g. lilac with gold, red & white" />
            <Input label="Size / measurements" name="size" placeholder="e.g. Panjabi 42, or chest 40 in" />
            <Input label="Occasion / needed by" name="occasion" placeholder="e.g. Pohela Boishakh, 10 April" />
            <Input label="Budget (৳, optional)" name="budget" inputMode="numeric" placeholder="e.g. 3000" />
          </div>

          <label className="block">
            <span className="text-sm font-medium text-cocoa">Your design idea</span>
            <textarea
              name="idea"
              required
              rows={4}
              className="input mt-1"
              placeholder="Describe the motif, story or feeling you want — lotus, peacock, alpana, Tagore lines…"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Your name" name="name" required autoComplete="name" />
            <Input label="Phone" name="phone" required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" />
          </div>

          <button className="btn-primary w-full">Send my idea on WhatsApp</button>
          {sent && (
            <p role="status" className="text-center text-sm text-moss-700">
              Your request opened in WhatsApp — press send and we’ll reply with a sketch and price. 🪷
            </p>
          )}
          <p className="text-center text-xs text-cocoa-light">
            Prefer Instagram or Facebook? Message us at{' '}
            <a href={site.instagramUrl} className="underline" target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>{' '}
            or{' '}
            <a href={site.facebookUrl} className="underline" target="_blank" rel="noreferrer">
              পদ্ম-Poddo
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  )
}

function Input({ label, ...rest }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-cocoa">{label}</span>
      <input className="input mt-1" {...rest} />
    </label>
  )
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-cocoa">{label}</span>
      <select name={name} className="input mt-1">
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  )
}
