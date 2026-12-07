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
    main.jsx, App.jsx, index.css     # entry, router + toaster, theme (colours, fonts)
    routes/router.jsx                # only "/" for now
    layouts/                         # RootLayout (scroll restore), UserLayout (navbar, footer, mobile bar)
    components/
      Home/                          # one file per homepage section
        HeroSection, Signatures, Menu/, Ambience, Reviews, Reserve, Visit
      User/Navbar, User/Footer, User/MobileActionBar
      Common/                        # HandNote (handwritten notes), Jaali (lattice band), VegMark
      Icon/, Logo/
    constants/                       # all content lives here, so edit it here
      contact.js                     # phone, address, hours, links
      menu.js                        # full menu by the restaurant's own section names
      signatures.js                  # the "Order these" dishes
      images.js                      # every photo URL in one place
      navigation.js, layout.js
    hooks/useOpenStatus.js           # live "Open now / Closed" from IST time
    schemas/reservationSchema.js     # zod validation for the booking form
    utils/price.js
```

## Look and feel

Set like a printed restaurant menu, not a template: flat colours from the dining room (ink, navy
booths, brass, a saffron and chilli-red from their sign), Rozha One for headings, Figtree for text,
and a few handwritten notes in Kalam. The copy is written in the restaurant's own voice ("we").

## Homepage sections

1. **Navbar**: logo, section links, *Order online* (Zomato), *Book a table*; a full-width menu on phones and tablets
2. **Hero**: sized to fit the first screen; the biryani with a handwritten note (photo first on phones), "Biryani, tandoor & Chinese.", hours and booking
3. **Order these**: on cream after the dark hero; Zafrani Mutton Biryani, Thread Chicken, Apollo Fish, Chicken 99,
   Goan Prawns and Apricot Delight, each with a photo and a line about the dish
4. **Menu**: a printed-style menu card with the restaurant's 11 sections (*Angaar Ke Tohfe*,
   *Basmati Khazana*, *Dariya Ke Daaman Se*…), search and a vegetarian-only filter
5. **Inside**: a photo spread on navy (the colour of their booths)
6. **Reviews**: real ratings and the most-mentioned dishes, with no invented testimonials
7. **Book a table**: validated form (react-hook-form + zod), or call
8. **Finding us**: directions, live hours, the map and practical details
9. **Footer**, plus a Call / Directions / Book bar on phones and tablets

## Phones and tablets first

Most visitors will be on a phone, so every section is laid out for 320px and up, then tablets, then laptops:
the menu's section names become a swipeable row, form fields use 16px text so iPhones don't zoom in,
buttons and form fields are sized for thumbs, and the map sits right after the address on small screens.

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
