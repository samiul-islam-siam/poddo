import { LuHeart, LuScissors } from 'react-icons/lu'
import { Link } from 'react-router-dom'
import { LotusMark } from '../components/Lotus'
import { SocialLinks } from '../components/TrustBadges'
import { careInstructions, whatYouFind } from '../data/site'

const gallery = ['/images/process/1.jpg', '/images/process/2.jpg', '/images/process/4.jpg', '/images/process/5.jpg']

export default function About() {
  return (
    <div>
      <section className="bg-[url(/images/brand/welcome.jpg)] bg-cover bg-center">
        <div className="bg-ivory/75">
          <div className="container-x grid items-center gap-10 py-16 md:grid-cols-[1fr_320px]">
            <div>
              <p className="eyebrow">Our story</p>
              <h1 className="mt-3 font-display text-5xl font-bold text-cocoa sm:text-6xl">
                Rooted in Bengal. <br />
                Reimagined through art.
              </h1>
              <p className="mt-4 font-script text-3xl text-terracotta-700">Where tradition meets imagination</p>
            </div>
            <img src="/images/brand/logo.jpg" alt="Poddo logo — Art you can wear" className="mx-auto w-64 rounded-full shadow-xl ring-8 ring-ivory md:w-full" />
          </div>
        </div>
      </section>

      <section className="container-x max-w-3xl space-y-6 py-14 text-lg leading-relaxed text-cocoa">
        <p className="font-display text-3xl leading-snug font-semibold">
          Poddo is a collection of art — hand-painted and block-printed sarees, Panjabis and more.
        </p>
        <p>
          We don’t believe beautiful things should simply be worn and forgotten. At Poddo, every piece is created to hold a little story — a
          thoughtful composition of colour, craft and imagination.
        </p>
        <p>
          The lotus — <span className="font-bangla">পদ্ম</span> — rises from muddy water and still opens clean and beautiful. Bringing the
          colours of Bengal, the beauty of nature and the stories we all know to life in a new way is what we try to do. So at Poddo you won’t
          just find a piece of clothing — you’ll find something whose design, colour and details hide a story.
        </p>
        <p>
          From the first sketch to the final detail, we create pieces that feel less like something you’ve bought and more like a work of art
          that found its way to you. Because to us, clothing is not just fabric — it is <em>a piece of art you can wear</em>.
        </p>
      </section>

      <section className="bg-moss-50 py-14">
        <div className="container-x">
          <h2 className="font-display text-4xl font-bold text-cocoa">What you’ll find at Poddo</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whatYouFind.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white/80 p-6 ring-1 ring-cocoa/10">
                <LotusMark className="size-8 text-dusty-500" />
                <h3 className="mt-2 font-display text-2xl font-semibold text-cocoa">{w.title}</h3>
                <p className="mt-1 text-sm text-cocoa-light">{w.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 font-semibold text-terracotta-700">
            <LuScissors className="size-5" aria-hidden="true" />
            Customisation is available for everything above.</p>
        </div>
      </section>

      <section className="container-x py-14">
        <h2 className="font-display text-4xl font-bold text-cocoa">Behind the brush</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {gallery.map((src, i) => (
            <div key={src} className="aspect-3/4 overflow-hidden rounded-2xl">
              <img src={src} alt={`Poddo making process ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-6 md:grid-cols-[320px_1fr]">
        <img src="/images/brand/care.jpg" alt="Poddo care instructions card" loading="lazy" className="mx-auto w-full max-w-xs rounded-3xl" />
        <div className="self-center">
          <h2 className="font-display text-4xl font-bold text-cocoa">Caring for your Poddo piece</h2>
          <ol className="mt-4 space-y-2">
            {careInstructions.map((c, i) => (
              <li key={c} className="flex gap-3">
                <LuHeart className="mt-1 size-4 shrink-0 fill-dusty-300 text-dusty-500" aria-hidden="true" />
                <span>
                  <span className="sr-only">{i + 1}. </span>
                  {c}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-primary">
              Explore the collection
            </Link>
            <Link to="/custom" className="btn-outline">
              Customise your piece
            </Link>
          </div>
          <SocialLinks className="mt-6 text-cocoa" />
        </div>
      </section>
    </div>
  )
}
