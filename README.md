# Poddo (পদ্ম) — online store

Frontend-only B2C e-tailer website for Poddo (পদ্ম) — *Art you can wear*: hand-painted and block-printed sarees and Panjabis.
Built with React + Vite + TypeScript, Tailwind CSS v4 and React Router.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Content & placeholders

The real content comes from the Facebook posts in `contents/`. Photos are resized into `public/images/` by:

```bash
python scripts/prepare-images.py   # edit the selections at the top to change covers/order
```

Still to confirm (search the code for `TODO`):

| What | Where |
|---|---|
| WhatsApp/phone, email, bKash/Nagad number, Messenger link, delivery fees | `src/data/site.ts` |
| Prices for Krishnachura, Hemontika, Kusumita and both Panjabis (assumed) | `src/data/products.ts` |
| Return/exchange rules (not stated on the page) | `policies.returns` in `src/data/site.ts` |

## Pages and the path to purchase

| Stage | Page | Route |
|---|---|---|
| Awareness | Home ("Art you can wear", launch offer, collections, made-by-hand story) | `/` |
| Consideration | Shop (collection filter, sort, premium teaser) | `/shop` |
| Decision | Product (photo gallery, sizes, advance note, care, trust badges) | `/product/:slug` |
| Purchase | Cart, then Checkout (advance via bKash/Nagad + cash on delivery, gift note, or order on WhatsApp) | `/cart`, `/checkout` |
| Customisation | Custom order request sent via WhatsApp | `/custom` |
| Post-purchase | Order confirmation, Track order, review CTA | `/order/:id`, `/track` |
| Trust | About, Contact, FAQ, Policies | `/about`, `/contact`, `/faq`, `/policies/*` |

## Launch tracking

- Vanity URL: **`/fb`** redirects to `/?utm_source=facebook&utm_medium=social&utm_campaign=launch90`
- UTM values are kept for the browser session and attached to each order (shown on the confirmation page).

## Frontend-only limitations

There is no backend yet. Orders are saved only in the customer's browser (localStorage), and no payment is taken. The order tracking timeline is a demo that moves forward every 3 minutes. A real launch needs a database, an order inbox, and a payment gateway such as SSLCommerz or bKash.

## Deploy

- **Vercel**: import the folder or Git repo. Framework preset is Vite. `vercel.json` handles SPA routing.
- **Netlify**: import the Git repo. `netlify.toml` sets the build command, publish directory, Node version and SPA routing.
