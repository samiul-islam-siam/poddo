import type { IconType } from 'react-icons'
import { LuFlower2, LuGift, LuPaintbrush, LuScissors } from 'react-icons/lu'

// ─────────────────────────────────────────────────────────────
// Business details for Poddo (পদ্ম). Values marked TODO are
// placeholders — replace them with the real information.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Poddo',
  nameBn: 'পদ্ম',
  tagline: 'Art you can wear',
  intro: 'Rooted in Bengal. Reimagined through art.',
  // Online value proposition shown in the home hero
  valueProposition:
    'Hand-painted and block-printed sarees and Panjabis — every piece holds a little story of colour, craft and Bengal. Made by hand, customised for you.',

  facebookUrl: 'https://www.facebook.com/share/1dERKiHptu/',
  instagramUrl: 'https://www.instagram.com/poddo_bdofficial/',
  instagramHandle: '@poddo_bdofficial',
  tiktokUrl: 'https://www.tiktok.com/@_poddo2609_',
  tiktokHandle: '@_poddo2609_',
  messengerUrl: 'https://m.me/', // TODO: m.me/<page-username>
  whatsappNumber: '8801XXXXXXXXX', // TODO: real number, international format without +
  phone: '+880 1XXX-XXXXXX', // TODO
  email: 'poddo@example.com', // TODO: real email
  address: 'Dhaka, Bangladesh', // TODO
  hours: 'Every day, 10am – 10pm', // TODO
  bkashNumber: '01XXXXXXXXX', // TODO: bKash/Nagad personal or merchant number

  currency: '৳',
  delivery: {
    insideDhaka: { label: 'Inside Dhaka', fee: 70, days: '2–3 days' }, // TODO: confirm fee
    outsideDhaka: { label: 'Outside Dhaka', fee: 130, days: '3–5 days' }, // TODO: confirm fee
  },
  // From the page: everyday sarees pay the delivery charge in advance; premium & custom pay 30% in advance
  premiumAdvanceRate: 0.3,
  paymentMethods: ['bKash', 'Nagad'],

  launchOffer: {
    title: 'Website launch offer',
    lines: ['A surprise gift with each of our first 10 orders', 'Free home delivery for our first 5 customers'],
  },
}

export type DeliveryZone = 'insideDhaka' | 'outsideDhaka'

export const whatYouFind = [
  { title: 'Everyday Wear', text: 'Soft, comfortable block-printed cotton sarees — within easy reach at a modest price.' },
  {
    title: 'Premium Collection',
    text: 'Hand-painted, one-of-a-kind organza, silk, half-silk and cotton sarees — for those who always choose something artistic.',
  },
  { title: 'Hand-painted Panjabi', text: 'Hand-painted and block-printed cotton and silk Panjabis — made to order in your colour and size.' },
  { title: 'Kurti, Kameez & Orna', text: 'Hand-painted on organza, silk or cotton, made to your measurements.' },
]

export const pillars: { icon: IconType; title: string; text: string }[] = [
  { icon: LuPaintbrush, title: 'Painted by hand', text: 'Every motif is drawn and painted with a brush — no two pieces are exactly alike.' },
  { icon: LuFlower2, title: 'Rooted in Bengal', text: 'Tangail tant, block prints and colours from Bengal’s festivals and nature.' },
  { icon: LuScissors, title: 'Customisation available', text: 'Any colour, any size, any design — tell us your story and we will paint it.' },
  { icon: LuGift, title: 'Gift-ready', text: 'Add a handwritten note for someone you love. We pack every order with care.' },
]

export const careInstructions = [
  'Dry clean only',
  'Shampoo wash only',
  'Do not bleach',
  'Avoid direct sunlight',
  'Store in a cool, dry place',
  'Handle with love',
]

export const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Add a piece to your cart and check out with your name, phone and address — or message us on Facebook, Instagram or WhatsApp. We confirm every order personally before it is shipped.',
  },
  {
    q: 'Why do I need to pay an advance?',
    a: `Poddo is a new, small business, so to avoid unpleasant situations we ask for the delivery charge in advance for everyday sarees, and ${Math.round(
      site.premiumAdvanceRate * 100,
    )}% of the price in advance for premium, Panjabi and customised pieces. The rest is paid in cash on delivery.`,
  },
  {
    q: 'How do I pay the advance?',
    a: 'Send the advance via bKash or Nagad after placing your order and share the transaction ID with us. We will confirm your order as soon as we receive it.',
  },
  {
    q: 'Can I customise a design?',
    a: 'Yes! Sarees, Panjabis, kurtis, kameez and ornas can be customised — any colour, any size, any design. Use the Customise page or message us with your idea.',
  },
  {
    q: 'Can I add a gift note?',
    a: 'Of course. Write your message at checkout and we will add a handwritten note (chirkut) to the parcel.',
  },
  {
    q: 'Can I buy a saree and Panjabi as a combo?',
    a: 'Yes — matching saree–Panjabi combos are available. Add both to your cart or ask us to design a matching pair.',
  },
  {
    q: 'How long does delivery take?',
    a: `${site.delivery.insideDhaka.days} inside Dhaka and ${site.delivery.outsideDhaka.days} outside Dhaka for ready pieces. Customised pieces need extra time to paint — we will tell you the date when you order.`,
  },
  {
    q: 'How do I care for a hand-painted piece?',
    a: 'Dry clean or gently wash with shampoo, never bleach, avoid direct sunlight and store in a cool, dry place. And handle with love!',
  },
]

export const policies: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  shipping: {
    title: 'Shipping Policy',
    sections: [
      { heading: 'Where we deliver', body: 'We deliver all over Bangladesh through trusted courier partners.' },
      {
        heading: 'Charges & timing',
        body: `Inside Dhaka: ${site.currency}${site.delivery.insideDhaka.fee} (${site.delivery.insideDhaka.days}). Outside Dhaka: ${site.currency}${site.delivery.outsideDhaka.fee} (${site.delivery.outsideDhaka.days}).`,
      },
      {
        heading: 'Advance payment',
        body: `Everyday sarees: delivery charge in advance. Premium, Panjabi and customised pieces: ${Math.round(
          site.premiumAdvanceRate * 100,
        )}% in advance. The rest is cash on delivery.`,
      },
      { heading: 'Custom orders', body: 'Hand-painted custom pieces are made after your advance is received. We share the expected delivery date when confirming.' },
      { heading: 'Delays', body: 'During festivals, holidays or bad weather delivery can take longer. We will always keep you informed.' },
    ],
  },
  returns: {
    title: 'Return & Exchange Policy',
    sections: [
      // TODO: confirm Poddo's actual return/exchange rules
      {
        heading: 'Damaged or wrong item',
        body: 'If your parcel arrives damaged or you received the wrong piece, message us within 48 hours of delivery with your order ID and photos/unboxing video. We will exchange it or refund you.',
      },
      { heading: 'Check on delivery', body: 'Please check the parcel in front of the delivery person before paying.' },
      { heading: 'Hand-made nature', body: 'Hand-painted and block-printed pieces have small variations in colour and line — that is the beauty of handmade, not a defect.' },
      { heading: 'Custom pieces', body: 'Customised pieces are made just for you and cannot be returned unless they are damaged or differ from the agreed design.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { heading: 'What we collect', body: 'Only the details needed to deliver your order: name, phone number, address and optional email.' },
      { heading: 'How we use it', body: 'To confirm, deliver and support your order. We never sell your information.' },
      { heading: 'Who we share it with', body: 'Your name, phone and address are shared with our courier partner only to deliver your parcel.' },
      { heading: 'Your choices', body: 'Message us any time to view, correct or delete your information.' },
    ],
  },
}
