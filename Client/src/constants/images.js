/** Every photo on the site lives here, so they can all be swapped in one place.
 *
 *  These are free-to-use stand-ins from Unsplash (unsplash.com/license), picked to match the
 *  dark look of Mak's Kitchen's own Instagram. Replace them with the restaurant's real photos
 *  (put the files in src/assets and import them) before the site goes live. */
const unsplash = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMAGES = {
    // Hero
    heroBiryani: unsplash('photo-1691171047312-d809eccef46d', 1200),

    // Signature dishes
    biryani: unsplash('photo-1691171047462-66025ecd5efc'),
    crispyFried: unsplash('photo-1750680229991-726754d4d58b'),
    masalaFry: unsplash('photo-1603496987351-f84a3ba5ec85'),
    sizzler: unsplash('photo-1603662953903-733bc0c3e134'),
    prawns: unsplash('photo-1764337944130-45560c1f8b41'),
    dessert: unsplash('photo-1794125342522-c49409ed54c9'),

    // The dining room and the photo spread
    interiorWarm: unsplash('photo-1698368901765-4caeb0caec97', 1100),
    interiorBar: unsplash('photo-1689079564957-83e3641c7fd8'),
    kebabPlatter: unsplash('photo-1691171047281-e30fd549803b'),
    naanStack: unsplash('photo-1640625314547-aee9a7696589'),
}
