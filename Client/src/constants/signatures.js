import { IMAGES } from './images'

/** "What to order": what diners name most in Google reviews (Thread Chicken, Apricot Delight,
 *  Apollo Fish, Zafrani Mutton Biryani) plus what the restaurant features on Instagram
 *  (Chicken 99, Goan Prawns). Prices live in the menu, not here. */
export const SIGNATURES = [
    {
        name: 'Zafrani Mutton Biryani',
        blurb: 'Saffron rice layered over mutton and sealed on dum.',
        image: IMAGES.biryani,
    },
    {
        name: 'Thread Chicken',
        blurb: 'Chicken pulled into fine threads and fried till it crunches. Our most talked-about starter.',
        image: IMAGES.crispyFried,
    },
    {
        name: 'Apollo Fish',
        blurb: 'Murrel tossed in a hot, tangy masala, the Hyderabad way.',
        image: IMAGES.masalaFry,
    },
    {
        name: 'Chicken 99',
        blurb: 'Crisp, fiery and made for sharing. One of our house specials.',
        image: IMAGES.sizzler,
    },
    {
        name: 'Goan Prawns',
        blurb: 'Prawns in a coastal spice mix, served dry.',
        image: IMAGES.prawns,
    },
    {
        name: 'Apricot Delight',
        blurb: 'Apricot, custard and cream, set in layers. Leave room for it.',
        image: IMAGES.dessert,
        veg: true,
    },
]
