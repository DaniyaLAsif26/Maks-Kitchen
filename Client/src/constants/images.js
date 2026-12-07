/** Every photo on the site lives here, so they can all be swapped in one place.
 *
 *  These are free-to-use stand-ins from Unsplash (unsplash.com/license), picked to match the
 *  dark, moody look of Mak's Kitchen's own Instagram. Replace them with the restaurant's real
 *  photos (put the files in src/assets and import them) before the site goes live. */
const unsplash = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMAGES = {
    heroBiryani: unsplash('photo-1691171047312-d809eccef46d', 1100),
    biryani: unsplash('photo-1691171047462-66025ecd5efc'),
    biryaniLift: unsplash('photo-1705174299330-939dd03cc864'),
    seekhKebab: unsplash('photo-1691171047403-0abfd83f0ea7'),
    kebabPlatter: unsplash('photo-1691171047281-e30fd549803b'),
    haryaliKebab: unsplash('photo-1727280376746-b89107a5b0df'),
    skewers: unsplash('photo-1705359573325-f2006d5e459f'),
    tandoori: unsplash('photo-1693820488674-4f8c98fbc0f9'),
    curry: unsplash('photo-1585937421612-70a008356fbe'),
    butterChicken: unsplash('photo-1603894584373-5ac82b2ae398'),
    gravy: unsplash('photo-1567529854338-fc097b962123'),
    prawns: unsplash('photo-1764337944130-45560c1f8b41'),
    crispyFried: unsplash('photo-1750680229991-726754d4d58b'),
    chilliChicken: unsplash('photo-1603496987351-f84a3ba5ec85'),
    sizzler: unsplash('photo-1603662953903-733bc0c3e134'),
    goldenBites: unsplash('photo-1646398123647-695431536f7c'),
    naan: unsplash('photo-1697155406014-04dc649b0953'),
    naanStack: unsplash('photo-1640625314547-aee9a7696589'),
    dessert: unsplash('photo-1794125342522-c49409ed54c9'),
    interiorWarm: unsplash('photo-1698368901765-4caeb0caec97', 1100),
    interiorBar: unsplash('photo-1689079564957-83e3641c7fd8'),
}
