# Ivory & Co. Dental Studio (Next.js)

Next.js 15 (App Router, TypeScript) conversion of the single-file HTML demo site.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Structure

- `app/globals.css`: the original stylesheet, unchanged
- `app/layout.tsx`: fonts (Google Fonts link), metadata, viewport
- `app/page.tsx`: page composition
- `lib/data.ts`: services, dentists, FAQ, journey steps, reviews
- `components/BookingContext.tsx`: shared booking state (service, dentist, date/time, patient details, validation)
- `components/Booking.tsx`: the 5-step request form; `Services` and `Dentists` pre-fill it via the context
- `components/Journey.tsx`, `Reel.tsx`, `Reviews.tsx`, `Header.tsx`, `PageEffects.tsx`: the scroll/interaction logic from the original script
- `public/hero.webp`, `public/videos/*.mp4`: media that was embedded as base64 in the HTML

Remote photos (studio, dentists) still hotlink the original URLs and fall back to the placeholder if they fail to load.
