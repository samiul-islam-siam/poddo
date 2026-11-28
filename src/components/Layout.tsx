import { useEffect, useState, type ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LuCircleCheck, LuClock, LuMail, LuMapPin, LuMenu, LuPhone, LuShoppingBag, LuWallet, LuX } from 'react-icons/lu'
import { SiWhatsapp } from 'react-icons/si'
import { useCart } from '../context/cart'
import { site } from '../data/site'
import { captureUtm, whatsappLink } from '../lib/utils'
import { Logo, LotusMark } from './Lotus'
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
  const { title, lines } = site.launchOffer
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), 4000)
    return () => clearInterval(id)
  }, [lines.length])

  return (
    <div className="overflow-hidden bg-moss-700 px-4 py-2 text-center text-xs font-medium text-ivory sm:text-sm">
      <LotusMark className="mr-1.5 inline size-4 align-[-3px] text-dusty-300 motion-safe:animate-soft-pulse" />
      <span className="sr-only">
        {title}: {lines.join(' · ')}
      </span>
      <span aria-hidden="true">
        {title}:{' '}
        {/* Keyed so the slide-in replays on every change */}
        <span key={i} className="inline-block motion-safe:animate-offer-in">
          {lines[i]}
        </span>
      </span>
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
          {open ? <LuX className="size-6" aria-hidden="true" /> : <LuMenu className="size-6" aria-hidden="true" />}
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
          <LuShoppingBag className="size-6" strokeWidth={1.6} aria-hidden="true" />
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
          <ul className="mt-3 space-y-2.5 text-sm">
            <FooterItem icon={LuPhone}>{site.phone}</FooterItem>
            <FooterItem icon={LuMail}>{site.email}</FooterItem>
            <FooterItem icon={LuMapPin}>{site.address}</FooterItem>
            <FooterItem icon={LuClock}>{site.hours}</FooterItem>
            <FooterItem icon={LuWallet}>Advance via {site.paymentMethods.join(' / ')}, rest cash on delivery</FooterItem>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/50">
        © {YEAR} Poddo (পদ্ম) · Rooted in Bengal. Inspired by Nature. Made with Art.
      </div>
    </footer>
  )
}

function FooterItem({ icon: Icon, children }: { icon: IconType; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <Icon className="mt-0.5 size-4 shrink-0 text-gold-500" aria-hidden="true" />
      <span>{children}</span>
    </li>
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
      <SiWhatsapp className="size-7" aria-hidden="true" />
    </a>
  )
}

function CartToast() {
  const { lastAdded } = useCart()
  if (!lastAdded) return null
  return (
    <div role="status" className="fixed inset-x-4 top-24 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl bg-cocoa px-4 py-3 text-sm text-ivory shadow-xl">
      <span className="flex items-center gap-2">
        <LuCircleCheck className="size-5 shrink-0 text-gold-500" aria-hidden="true" />
        {lastAdded} added to cart
      </span>
      <Link to="/cart" className="font-semibold text-gold-500">
        View cart
      </Link>
    </div>
  )
}
