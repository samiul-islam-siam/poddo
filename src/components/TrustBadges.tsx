import { site } from '../data/site'

const badges = [
  { icon: '🪷', label: 'Handmade in Bengal' },
  { icon: '✂️', label: 'Customisation available' },
  { icon: '🚚', label: 'Delivery all over Bangladesh' },
  { icon: '💌', label: 'Free handwritten gift note' },
]

export function TrustBadges({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-2 ${compact ? '' : 'sm:grid-cols-4'}`}>
      {badges.map((b) => (
        <li key={b.label} className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2.5 text-sm font-medium text-cocoa ring-1 ring-cocoa/10">
          <span aria-hidden="true">{b.icon}</span>
          {b.label}
        </li>
      ))}
    </ul>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    { label: 'Facebook', href: site.facebookUrl, handle: 'পদ্ম-Poddo' },
    { label: 'Instagram', href: site.instagramUrl, handle: site.instagramHandle },
    { label: 'TikTok', href: site.tiktokUrl, handle: site.tiktokHandle },
  ]
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-current/25 transition hover:ring-current"
          >
            {l.label} <span className="opacity-70">{l.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
