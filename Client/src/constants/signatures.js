import { IMAGES } from './images'

/** "What to order": what diners name most in Google reviews (Thread Chicken, Apricot Delight,
 *  Apollo Fish, Zafrani Mutton Biryani) plus what the restaurant features on Instagram
 *  (Chicken 99, Goan Prawns). `mentions` = number of Google reviews naming the dish (Dec 2026). */
export const SIGNATURES = [
    {
        name: 'Zafrani Mutton Biryani',
        blurb: 'Saffron rice layered over mutton and sealed on dum. Reviewers single it out by name.',
        price: 515,
        image: IMAGES.biryani,
        mentions: 22,
    },
    {
        name: 'Thread Chicken',
        blurb: 'Chicken pulled into fine threads and fried till it crunches. Our most talked-about starter.',
        price: 500,
        image: IMAGES.crispyFried,
        mentions: 92,
    },
    {
        name: 'Apollo Fish',
        blurb: 'Murrel tossed in a hot, tangy masala, the Hyderabad way.',
        price: 573,
        image: IMAGES.masalaFry,
        mentions: 23,
    },
    {
        name: 'Chicken 99',
        blurb: 'Crisp, fiery and made for sharing. One of our house specials.',
        price: 470,
        image: IMAGES.sizzler,
    },
    {
        name: 'Goan Prawns',
        blurb: 'Prawns in a coastal spice mix, served dry.',
        price: 573,
        image: IMAGES.prawns,
    },
    {
        name: 'Apricot Delight',
        blurb: 'Apricot, custard and cream, set in layers. Leave room for it.',
        price: 200,
        image: IMAGES.dessert,
        mentions: 38,
        veg: true,
    },
]
