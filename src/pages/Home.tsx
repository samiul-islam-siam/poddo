import { LuGift, LuHeart } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { SocialLinks } from '../components/TrustBadges'
import { collections, products, productImage } from '../data/products'
import { careInstructions, pillars, site } from '../data/site'

const heroProducts = ['nilkonthi', 'krishnachura', 'panjabi-teal']

const process = [
  { img: '/images/process/1.jpg', title: 'Sketch', text: 'Every design starts as a pencil drawing in our sketchbook.' },
  { img: '/images/process/3.jpg', title: 'Choose the fabric', text: 'Organza, silk, half-silk, Tangail cotton — chosen for the story.' },
  { img: '/images/process/5.jpg', title: 'Paint by hand', text: 'Each motif is painted with a brush, one stroke at a time.' },
]

export default function Home() {
  const hero = heroProducts.map((slug) => products.find((p) => p.slug === slug)!)

  return (
    <>
      {/* Hero: online value proposition */}
      <section className="relative overflow-hidden bg-[url(/images/brand/welcome.jpg)] bg-cover bg-center">
        <div className="absolute inset-0 bg-ivory/90" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">{site.intro}</p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] font-bold text-cocoa sm:text-7xl">
              Art you <br className="hidden sm:block" />
              can <span className="font-script font-normal text-terracotta-700">wear</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-cocoa-light">{site.valueProposition}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary">
                Shop the collection
              </Link>
              <Link to="/custom" className="btn-outline">
                Customise your piece
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {hero.map((p, i) => (
              <Link
                key={p.slug}
                to={`/product/${p.slug}`}
                className={`aspect-3/5 overflow-hidden rounded-full shadow-lg ring-4 ring-ivory ${i === 1 ? '-translate-y-6' : 'translate-y-4'}`}
              >
                <img src={productImage(p)} alt={p.name} className="h-full w-full object-cover" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Launch offer */}
      <section className="container-x mt-10">
        <div className="flex flex-col gap-4 rounded-3xl bg-dusty-100 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="eyebrow text-dusty-700">{site.launchOffer.title}</p>
            <ul className="mt-2 space-y-1 font-display text-xl font-semibold text-cocoa sm:text-2xl">
              {site.launchOffer.lines.map((l) => (
                <li key={l} className="flex items-center gap-2.5">
                  <LuGift className="size-5 shrink-0 text-terracotta-700" aria-hidden="true" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <Link to="/shop" className="btn-primary shrink-0">
            Claim your gift
          </Link>
        </div>
      </section>

      {/* Collections */}
      <section className="container-x mt-16">
        <h2 className="font-display text-4xl font-bold text-cocoa">Our collections</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <CollectionTile to="/shop?collection=everyday" img={productImage(products[1])} c="everyday" />
          <CollectionTile to="/shop?collection=panjabi" img={productImage(products[5])} c="panjabi" />
          <CollectionTile to="/custom" img="/images/brand/premium-organza.jpg" c="premium" soon />
        </div>
      </section>

      {/* Products */}
      <section className="container-x mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl font-bold text-cocoa">New arrivals</h2>
            <p className="mt-1 text-cocoa-light">Our first collection — named after the colours of Bengal.</p>
          </div>
          <Link to="/shop" className="shrink-0 text-sm font-semibold text-terracotta-700 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Made by hand */}
      <section className="mt-20 bg-moss-50 py-16">
        <div className="container-x">
          <p className="eyebrow">From the first sketch to the final detail</p>
          <h2 className="mt-2 font-display text-4xl font-bold text-cocoa">Made by hand, for you</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {process.map((s, i) => (
              <figure key={s.title}>
                <div className="aspect-4/5 overflow-hidden rounded-2xl">
                  <img src={s.img} alt={s.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-3">
                  <span className="font-display text-2xl font-semibold text-cocoa">
                    {i + 1}. {s.title}
                  </span>
                  <p className="text-sm text-cocoa-light">{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Why Poddo */}
      <section className="container-x mt-16">
        <h2 className="text-center font-display text-4xl font-bold text-cocoa">Why Poddo?</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((w) => (
            <div key={w.title} className="rounded-2xl bg-white/70 p-6 text-center ring-1 ring-cocoa/10">
              <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-dusty-100 text-terracotta-700">
                <w.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-semibold text-cocoa">{w.title}</h3>
              <p className="mt-2 text-sm text-cocoa-light">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customise CTA */}
      <section className="container-x mt-16">
        <div className="grid overflow-hidden rounded-3xl bg-terracotta-700 text-ivory md:grid-cols-2">
          <img src="/images/process/5.jpg" alt="Hand painting a Panjabi" loading="lazy" className="h-64 w-full object-cover md:h-full" />
          <div className="p-8 sm:p-12">
            <p className="font-script text-3xl text-gold-100">Your choice, our brushstrokes</p>
            <h2 className="mt-2 font-display text-4xl font-bold">Any colour. Any size. Any design.</h2>
            <p className="mt-3 text-ivory/85">
              Sarees, Panjabis, kurtis, kameez and ornas — painted to your story. Matching saree–Panjabi combos too.
            </p>
            <Link to="/custom" className="btn mt-6 bg-ivory text-terracotta-700 hover:bg-white">
              Start a custom order
            </Link>
          </div>
        </div>
      </section>

      {/* Care + follow */}
      <section className="container-x mt-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-moss-700 p-8 text-ivory">
          <h2 className="font-display text-3xl font-bold">Care instructions</h2>
          <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {careInstructions.map((c, i) => (
              <li key={c} className="flex items-center gap-2">
                <LuHeart className="size-4 shrink-0 fill-dusty-300 text-dusty-300" aria-hidden="true" />
                <span className="sr-only">{i + 1}.</span> {c}
              </li>
            ))}
          </ol>
          <p className="mt-6 font-script text-2xl text-dusty-300">With love, Poddo</p>
        </div>
        <div className="rounded-3xl bg-white/70 p-8 ring-1 ring-cocoa/10">
          <h2 className="font-display text-3xl font-bold text-cocoa">Follow our story</h2>
          <p className="mt-2 text-cocoa-light">New drops, behind-the-scenes painting and styling ideas — first on our socials.</p>
          <SocialLinks className="mt-5 text-cocoa" />
        </div>
      </section>
    </>
  )
}

function CollectionTile({ to, img, c, soon }: { to: string; img: string; c: keyof typeof collections; soon?: boolean }) {
  const col = collections[c]
  return (
    <Link to={to} className="group relative block aspect-4/5 overflow-hidden rounded-3xl md:aspect-3/4">
      <img src={img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
        {soon && <span className="mb-2 inline-block rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold">Coming soon</span>}
        <h3 className="font-display text-3xl font-bold">
          {col.name} <span className="font-bangla text-lg font-medium text-dusty-100">({col.nameBn})</span>
        </h3>
        <p className="mt-1 text-sm text-ivory/85">{col.blurb}</p>
      </div>
    </Link>
  )
}
