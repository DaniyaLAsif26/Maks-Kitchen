import { IMAGES } from './images'

/** Signature dishes: what diners name most in Google reviews (Thread Chicken, Apricot Delight,
 *  Apollo Fish, Zafrani Mutton Biryani) plus what the restaurant features on Instagram
 *  (Chicken 99, Goan Prawns). Prices live in the menu, not here. */
export const SIGNATURES = [
    {
        name: 'Zafrani Mutton Biryani',
        blurb: 'Tender mutton and long-grain rice, layered with saffron and slow-cooked on dum.',
        image: IMAGES.biryani,
    },
    {
        name: 'Thread Chicken',
        blurb: 'Crisp-fried chicken starter, and the dish most mentioned in our Google reviews.',
        image: IMAGES.crispyFried,
    },
    {
        name: 'Apollo Fish',
        blurb: 'Fried fish tossed in a hot, tangy Hyderabadi masala.',
        image: IMAGES.masalaFry,
    },
    {
        name: 'Chicken 99',
        blurb: 'Spiced fried chicken, a house speciality and a popular starter to share.',
        image: IMAGES.sizzler,
    },
    {
        name: 'Goan Prawns',
        blurb: 'Prawns cooked dry in Goan-style spices.',
        image: IMAGES.prawns,
    },
    {
        name: 'Apricot Delight',
        blurb: 'A layered dessert of apricot, custard and cream.',
        image: IMAGES.dessert,
        veg: true,
    },
]
