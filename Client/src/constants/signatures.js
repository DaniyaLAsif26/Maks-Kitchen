import { IMAGES } from './images'

/** The dishes the homepage puts first. Picked from what diners name most often in Google reviews
 *  (Thread Chicken, Apricot Delight, Apollo Fish, Zafrani Mutton Biryani) and what the restaurant
 *  itself features on Instagram (Chicken 99, Goan Prawns, kebabs). `mentions` = number of Google
 *  reviews that mention the dish (Dec 2026). */
export const SIGNATURES = [
    {
        name: 'Zafrani Mutton Biryani',
        blurb: 'Saffron-scented basmati layered over slow-cooked mutton and sealed on dum.',
        price: 515,
        image: IMAGES.biryani,
        mentions: 22,
        feature: true,
    },
    {
        name: 'Thread Chicken',
        blurb: 'Crunchy threads, bold flavours. The most talked-about starter on the menu.',
        price: 500,
        image: IMAGES.crispyFried,
        mentions: 92,
    },
    {
        name: 'Apollo Fish',
        blurb: 'Fresh murrel tossed in a fiery, tangy Hyderabadi-style masala.',
        price: 573,
        image: IMAGES.goldenBites,
        mentions: 23,
    },
    {
        name: 'Chicken 99',
        blurb: 'Crunchy bites, fiery delights. A house special from the wok.',
        price: 470,
        image: IMAGES.sizzler,
    },
    {
        name: 'Goan Prawns',
        blurb: 'Coastal spice and juicy prawns, a seafood favourite.',
        price: 573,
        image: IMAGES.prawns,
    },
    {
        name: 'Apricot Delight',
        blurb: 'The classic Hyderabadi dessert of apricot, cream and custard. Save room for it.',
        price: 200,
        image: IMAGES.dessert,
        mentions: 38,
        veg: true,
    },
]

/** "People say this place is known for", from Zomato */
export const KNOWN_FOR = ['Served quickly', 'Family crowd', 'Generous portions', 'Elaborate menu', 'Customisable food']

/** Dish names for the scrolling strip under the hero */
export const MARQUEE = [
    'Zafrani Mutton Biryani', 'Thread Chicken', 'Kandhari Kebab', 'Apollo Fish', 'Rogan Ghosht',
    'Chicken 99', 'Goan Prawns', 'Murgh Malai Kebab', 'Paneer Butter Masala', 'Apricot Delight',
]
