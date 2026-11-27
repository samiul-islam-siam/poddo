import type { IconType } from 'react-icons'
import { LuFlower2, LuMailOpen, LuScissors, LuTruck } from 'react-icons/lu'
import { SiFacebook, SiInstagram, SiTiktok } from 'react-icons/si'
import { site } from '../data/site'

const badges: { icon: IconType; label: string }[] = [
  { icon: LuFlower2, label: 'Handmade in Bengal' },
  { icon: LuScissors, label: 'Customisation available' },
  { icon: LuTruck, label: 'Delivery all over Bangladesh' },
  { icon: LuMailOpen, label: 'Free handwritten gift note' },
]

export function TrustBadges({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`grid grid-cols-2 gap-2 ${compact ? '' : 'sm:grid-cols-4'}`}>
      {badges.map((b) => (
        <li key={b.label} className="flex items-center gap-2 rounded-xl bg-white/70 px-3 py-2.5 text-sm font-medium text-cocoa ring-1 ring-cocoa/10">
          <b.icon className="size-5 shrink-0 text-terracotta-700" aria-hidden="true" />
          {b.label}
        </li>
      ))}
    </ul>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  const links = [
    { label: 'Facebook', icon: SiFacebook, href: site.facebookUrl, handle: 'পদ্ম-Poddo' },
    { label: 'Instagram', icon: SiInstagram, href: site.instagramUrl, handle: site.instagramHandle },
    { label: 'TikTok', icon: SiTiktok, href: site.tiktokUrl, handle: site.tiktokHandle },
  ]
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${l.label}: ${l.handle}`}
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-current/25 transition hover:ring-current"
          >
            <l.icon className="size-4" aria-hidden="true" />
            <span className="opacity-80">{l.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
