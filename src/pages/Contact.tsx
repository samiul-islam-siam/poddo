import { useState, type FormEvent } from 'react'
import { site } from '../data/site'
import { whatsappLink } from '../lib/utils'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    // Frontend only: hand the message to WhatsApp instead of a server
    window.open(whatsappLink(`Hi Poddo, this is ${data.get('name')}.\n${data.get('message')}`), '_blank', 'noreferrer')
    setSent(true)
  }

  const channels = [
    { icon: '💬', title: 'WhatsApp', text: 'Fastest reply', href: whatsappLink('Hi Poddo!') },
    { icon: '📘', title: 'Facebook', text: 'পদ্ম-Poddo', href: site.facebookUrl },
    { icon: '📸', title: 'Instagram', text: site.instagramHandle, href: site.instagramUrl },
    { icon: '🎵', title: 'TikTok', text: site.tiktokHandle, href: site.tiktokUrl },
    { icon: '📞', title: 'Call us', text: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, '')}` },
    { icon: '✉️', title: 'Email', text: site.email, href: `mailto:${site.email}` },
  ]

  return (
    <div className="container-x py-12">
      <h1 className="font-display text-5xl font-bold text-cocoa">Contact us</h1>
      <p className="mt-2 text-cocoa-light">We usually reply within an hour. Open {site.hours.toLowerCase()}.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ul className="grid gap-3 sm:grid-cols-2">
          {channels.map((c) => (
            <li key={c.title}>
              <a
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-full flex-col rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10 transition hover:ring-dusty-500"
              >
                <span className="text-2xl" aria-hidden="true">
                  {c.icon}
                </span>
                <span className="mt-2 font-semibold text-cocoa">{c.title}</span>
                <span className="text-sm text-cocoa-light">{c.text}</span>
              </a>
            </li>
          ))}
          <li className="rounded-2xl bg-white/70 p-5 ring-1 ring-cocoa/10 sm:col-span-2">
            <span className="font-semibold text-cocoa">📍 {site.address}</span>
            <p className="text-sm text-cocoa-light">Online store · delivery all over Bangladesh</p>
          </li>
        </ul>

        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white/70 p-6 ring-1 ring-cocoa/10">
          <h2 className="font-semibold text-cocoa">Send us a message</h2>
          <label className="block">
            <span className="text-sm font-medium text-cocoa">Your name</span>
            <input name="name" required className="input mt-1" autoComplete="name" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-cocoa">Message</span>
            <textarea name="message" required rows={5} className="input mt-1" />
          </label>
          <button className="btn-primary w-full">Send via WhatsApp</button>
          {sent && (
            <p role="status" className="text-sm text-moss-700">
              Thanks! Your message opened in WhatsApp — just press send.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
