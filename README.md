# Lucky Restaurant — biryani website

React + Vite + TypeScript · GSAP/ScrollTrigger · Lenis · Lucide

    npm install
    npm run dev
    npm run build

## Photos
Your food photos are in `public/photos/<key>.webp`; keys and alt text are in `src/lib/photos.json`.
To swap one, save a new file with the same name. Room, bar and spice photos still load from images.unsplash.com.

## Fill in `src/config.ts`
Phone, WhatsApp, email, address, hours, menu, prices, reviews and the booking endpoint.
Anything left empty hides or adapts (reviews section stays hidden until real reviews exist).
Bookings: set `reservation.endpoint` (Formspree/Web3Forms/your API) or `contact.whatsapp`.
Until one is set the form says booking isn't connected — it never fakes a confirmation.

## Design
Black base with saffron, chilli and emerald scenes (tokens at the top of `src/styles.css`). Headings are Anton, accents
Cormorant Garamond, body Manrope. Motion is GSAP ScrollTrigger (scrubbed, so it reverses). Offers are in `config.ts`.

## Menu and ordering
Dishes and prices (₹) are in `src/config.ts`; the prices and Popular / Chef’s special labels are samples.
Set `contact.whatsapp` (or `ordering.endpoint`) so orders reach you. Until then nothing is sent.
To give a dish without a photo one, save it as `public/photos/menu/<dish-name-with-dashes>.webp`, e.g. `butter-chicken.webp`.
