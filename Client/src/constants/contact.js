/** Mak's Kitchen contact details and public listings, shared by the whole site.
 *  Taken from their Zomato, Google Maps and Instagram pages (Dec 2026). */
export const CONTACT = {
    name: "Mak's Kitchen",
    tagline: 'Combining good flavours & fine dining',
    phone: '+91 90302 01028',
    address: '4th Floor, above KFC, opp. Pillar No. 3, Mehdipatnam',
    fullAddress: '10-3-76, 4th Floor, above KFC, opposite Pillar No. 3, PVNR Expressway, Mehdipatnam, Hyderabad, Telangana 500006',
    hours: 'Open daily · 1 PM – 12 AM',
    costForTwo: '₹1,100 for two',
    instagramHandle: '@makskitchenhyd',
}

// Opening hours in 24h IST, used for the live "Open now" badge
export const HOURS = { open: 13, close: 24 }

export const tel = `tel:${CONTACT.phone.replace(/\s/g, '')}`

// The restaurant's own Google Maps link, from their Instagram bio
export const directions = 'https://maps.app.goo.gl/giM31K7chr1fKKWE9'
export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent("Mak's Kitchen, PVNR Expressway, Mehdipatnam, Hyderabad")}&z=16&output=embed`

export const LINKS = {
    instagram: 'https://www.instagram.com/makskitchenhyd/',
    zomato: 'https://www.zomato.com/hyderabad/maks-kitchen-1-mehdipatnam',
    zomatoOrder: 'https://www.zomato.com/hyderabad/maks-kitchen-1-mehdipatnam/order',
}

// Public ratings shown in the hero and the reviews section
export const RATINGS = [
    { source: 'Google', score: '4.2', count: '3,400+ reviews' },
    { source: 'Zomato dining', score: '4.3', count: 'Dine-in ratings' },
    { source: 'Zomato delivery', score: '4.5', count: '9,200+ ratings' },
]
