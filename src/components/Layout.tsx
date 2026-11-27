import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useCart } from '../context/cart'
import { site } from '../data/site'
import { captureUtm, whatsappLink } from '../lib/utils'
import { Logo } from './Lotus'
import { SocialLinks } from './TrustBadges'

const YEAR = new Date().getFullYear()

const nav = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom', label: 'Customise' },
  { to: '/about', label: 'Our Story' },
  { to: '/track', label: 'Track Order' },
  { to: '/contact', label: 'Contact' },
]

export function Layout() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    captureUtm(search)
  }, [search])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatButton />
      <CartToast />
    </div>
  )
}

function AnnouncementBar() {
  return (
    <div className="bg-moss-700 px-4 py-2 text-center text-xs font-medium text-ivory sm:text-sm">
      🪷 {site.launchOffer.title}: {site.launchOffer.lines.join(' · ')}
    </div>
  )
}

function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-cocoa/10 bg-ivory/90 backdrop-blur">
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <button
          className="-ml-2 rounded-lg p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <Link to="/" aria-label="Poddo home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-terracotta-700 ${isActive ? 'text-terracotta-700' : 'text-cocoa'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/cart" className="relative rounded-full p-2 hover:bg-dusty-100" aria-label={`Cart, ${count} items`}>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path d="M6 7h12l-1 13H7L6 7z" />
            <path d="M9 7a3 3 0 016 0" />
          </svg>
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-700 px-1 text-xs font-bold text-white">
              {count}
            </span>
          )}
        </Link>
      </div>
      {open && (
        <nav className="border-t border-cocoa/10 bg-ivory lg:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `block px-6 py-3 font-medium ${isActive ? 'text-terracotta-700' : 'text-cocoa'}`}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-20 bg-cocoa text-ivory/80">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-bold text-ivory">
            Poddo <span className="font-bangla text-2xl text-dusty-300">পদ্ম</span>
          </p>
          <p className="font-script text-2xl text-gold-500">Art you can wear</p>
          <p className="mt-3 text-sm">{site.intro} Where tradition meets imagination.</p>
          <SocialLinks className="mt-5 text-ivory" />
        </div>
        <FooterCol
          title="Shop"
          links={[
            ['/shop', 'All pieces'],
            ['/shop?collection=everyday', 'Everyday Sarees'],
            ['/shop?collection=panjabi', 'Hand-Painted Panjabi'],
            ['/custom', 'Customise your piece'],
          ]}
        />
        <FooterCol
          title="Help"
          links={[
            ['/track', 'Track order'],
            ['/faq', 'FAQ'],
            ['/policies/shipping', 'Shipping & advance'],
            ['/policies/returns', 'Returns & exchange'],
            ['/policies/privacy', 'Privacy policy'],
          ]}
        />
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-ivory uppercase">Contact</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>📞 {site.phone}</li>
            <li>✉️ {site.email}</li>
            <li>📍 {site.address}</li>
            <li>🕙 {site.hours}</li>
            <li>💳 Advance via {site.paymentMethods.join(' / ')}, rest cash on delivery</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/50">
        © {YEAR} Poddo (পদ্ম) · Rooted in Bengal. Inspired by Nature. Made with Art.
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-wide text-ivory uppercase">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="hover:text-ivory">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ChatButton() {
  const { pathname } = useLocation()
  // Keep clear of the sticky "Buy now" bar on product pages (mobile)
  const raised = pathname.startsWith('/product/')
  return (
    <a
      href={whatsappLink('Hi Poddo! I have a question.')}
      target="_blank"
      rel="noreferrer"
      className={`fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 ${raised ? 'bottom-24 md:bottom-6' : 'bottom-6'}`}
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.3c0-.1-.2-.2-.4-.3z" />
      </svg>
    </a>
  )
}

function CartToast() {
  const { lastAdded } = useCart()
  if (!lastAdded) return null
  return (
    <div role="status" className="fixed inset-x-4 top-24 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl bg-cocoa px-4 py-3 text-sm text-ivory shadow-xl">
      <span>✓ {lastAdded} added to cart</span>
      <Link to="/cart" className="font-semibold text-gold-500">
        View cart
      </Link>
    </div>
  )
}
