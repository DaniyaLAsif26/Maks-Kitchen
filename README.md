# Mak's Kitchen – Website

Homepage for **Mak's Kitchen**, a multi-cuisine restaurant on the 4th floor above KFC, opposite
Pillar No. 3 on the PVNR Expressway in Mehdipatnam, Hyderabad.

MERN stack: React + Vite + Tailwind CSS v4 in `Client/`. The Express/MongoDB `Server/` is not
built yet. The folder layout follows the Diagnostic-2 project.

## Run it

```bash
cd Client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in Client/dist
npm run lint
```

## Structure

```
Client/
  index.html
  vite.config.js
  public/favicon.svg
  src/
    main.jsx, App.jsx, index.css     # entry, router + toaster, theme (colours, fonts, animations)
    routes/router.jsx                # only "/" for now
    layouts/                         # RootLayout (scroll restore), UserLayout (navbar, footer, mobile bar)
    components/
      Home/                          # one file per homepage section
        HeroSection, Marquee, About, Signatures, Menu/, Ambience,
        Amenities, Reviews, Reserve, Faq, Visit
      User/Navbar, User/Footer, User/MobileActionBar
      Common/                        # SectionHeading, SectionAccents (jaali pattern, ornaments), VegMark
      Icon/, Logo/
    constants/                       # all content lives here, so edit it here
      contact.js                     # phone, address, hours, links, ratings
      menu.js                        # full menu by the restaurant's own section names
      signatures.js                  # featured dishes, "known for", marquee
      images.js                      # every photo URL in one place
      navigation.js, layout.js
    hooks/useOpenStatus.js           # live "Open now / Closed" from IST time
    schemas/reservationSchema.js     # zod validation for the booking form
    utils/price.js
```

## Homepage sections

1. **Top bar + navbar**: live open/closed status, address, Instagram, phone, *Order online* (Zomato), *Reserve a table*
2. **Hero**: their own tagline "Combining good flavours & fine dining", the biryani plate, Google and Zomato ratings
3. **Dish marquee**
4. **The dining room**: ambience in words, 160+ dishes, 3 cuisines, hours, ₹1,100 for two, "known for" tags
5. **House signatures**: Zafrani Mutton Biryani, Thread Chicken, Apollo Fish, Chicken 99, Goan Prawns, Apricot Delight, with the number of Google reviews that name each one
6. **Menu explorer**: 11 sections under the restaurant's own names (*Angaar Ke Tohfe*, *Basmati Khazana*, *Dariya Ke Daaman Se*…), search and a veg-only filter
7. **Ambience**: photo mosaic on navy (the colour of their booths)
8. **Good to know**: amenities from Zomato (family friendly, free parking, Wi-Fi, step-free entry…)
9. **Reviews**: real ratings and the most-mentioned dishes, with no invented testimonials
10. **Reserve a table**: validated form (react-hook-form + zod)
11. **FAQs**, then **Visit us** with an embedded Google Map
12. **Footer**, plus a Call / Directions / Reserve bar on phones

## Before showing it to the restaurant

- **Photos**: `constants/images.js` uses free Unsplash stand-ins picked to match their dark Instagram
  style. Swap in their own food and dining-room photos (navy booths, brass lanterns, jaali screens).
- **Logo**: `components/Logo/Logo.jsx` is a CSS wordmark modelled on their sign. Replace it with their logo file.
- **Prices**: taken from their Zomato delivery menu (Dec 2026). Dine-in prices may be different.
- **Reservation form**: it validates and shows a confirmation but does not send anything yet.
  Hook it up to `POST /api/reservations` in `Reserve.jsx` once the Server exists.

## Sources

- Zomato: https://www.zomato.com/hyderabad/maks-kitchen-1-mehdipatnam
- Instagram: https://www.instagram.com/makskitchenhyd/
- Google Maps: 4.2★ from 3,407 reviews; the listing has no website yet
