# AlGlorythm

A multi-page community website for **AlGlorythm** â€” a tech community around algorithms, AI and machine learning.

Spelled exactly as **AlGlorythm** (capital A, lowercase L, capital G). Do not "correct" it to AI.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Pages

- `/` â€” Home: giant wordmark hero, marquee ticker, stats, featured events, About/Team/Partners teasers
- `/about` â€” mission, what we do, timeline, oversized pillar blocks
- `/team` â€” member cards (editable in Admin mode)
- `/events` â€” upcoming/past filter (editable in Admin mode)
- `/partners` â€” partner grid + become-a-partner CTA

Every page shares the top navigation and footer with email, social links and a short message form.

## Admin mode (prototype)

1. Scroll to the footer and click the discreet **Admin** link.
2. Enter the passcode (default: `alglorythm2026`).
3. An **ADMIN MODE ON** bar appears at the top with a log out button.
4. On Team and Events pages you can add, edit and delete members/events. Changes appear immediately on public pages.

### Change the admin passcode

Edit `ADMIN_PASSCODE` in `src/data/seed.js`.

> This is a client-side prototype gate â€” it is not real security. Do not use it to protect sensitive data.

## Where data is stored

Seed content lives in `src/data/seed.js` (team, events, partners, stats).

Edits made in Admin mode are saved in your browser's `localStorage` under the key:

```
alglorythm_data_v2
```

Stored shape:

```json
{
  "events": [ { "id": "e1", "title": "...", "date": "2026-07-12", "...": "..." } ],
  "team": [ { "id": "t1", "name": "...", "role": "...", "links": {} } ]
}
```

To reset to seed data, clear that key in browser dev tools (Application → Local Storage → your site URL) or run:

```js
localStorage.removeItem('alglorythm_data_v2')
```

...then reload.

Older `alglorythm_data_v1` data is ignored, so the new seeded team photos load automatically.

Admin sign-in state is kept in `sessionStorage` under `alglorythm_admin` so it ends with the browser tab session.

## Replace placeholder content

- Contact email: `alglorythm0@gmail.com` and `alglorythm0@gmail.com` â€” search `src/components/Footer.jsx` and `src/pages/Partners.jsx`.
- Social URLs: `src/components/Footer.jsx`, `src/pages/Events.jsx`, and team links in `src/data/seed.js`.
- Join / form links: search `https://forms.gle/placeholder-alglorythm` across `src/`.
- Team and event images: Unsplash URLs in `src/data/seed.js` (replace via Admin mode or directly in the seed file).
- Partner names/tags: `seedPartners` in `src/data/seed.js`.

## Design notes

- Palette: lavender `#C4A8F5`, indigo-black `#2A1450`, purple `#8A4FD6`, acid yellow `#E8FF5A`.
- Typography: Archivo Black (display), Space Grotesk (body), Space Mono (metadata).
- Brutalist borders/hard shadows, maximalist stickers/marquees, spatial z-layers/parallax/tilt.
- Motion is disabled under `prefers-reduced-motion`; 3D/parallax simplified on small screens.
- Logo mark: the "A" with a four-point sparkle inside and an orbit ring swooping around it (see `public/logo.svg`).

