import { IMAGES } from '../../constants/images'
import { CONTACT, LINKS } from '../../constants/contact'
import { wrap } from '../../constants/layout'
import JaaliBand from '../Common/JaaliBand'

/** The dining room in a few photos, staggered like a magazine spread, on the navy of the booths. */
export default function Ambience() {
    return (
        <section id="inside" className="scroll-mt-20 bg-navy-deep text-paper">
            {/* The lattice from the screens in this room, in the brass of its fittings */}
            <JaaliBand className="border-t-transparent border-b-white/10 bg-navy" tone="text-brass/45" />

            <div className={`${wrap} py-14 sm:py-24 lg:py-28`}>
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <h2 className="font-display text-[2.4rem] leading-[1.02] sm:text-6xl lg:col-span-7">
                        Booths by the window, the city lit up outside.
                    </h2>
                    <p className="max-w-md leading-relaxed text-paper/65 lg:col-span-4 lg:col-start-9">
                        Big tables for family dinners, quieter booths for two, and a room that stays easy-going till
                        midnight. We post new dishes on Instagram at{' '}
                        <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="text-saffron underline underline-offset-4">
                            {CONTACT.instagramHandle}
                        </a>.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-12 gap-x-3 gap-y-6 sm:mt-14 sm:gap-5">
                    <figure className="col-span-12 md:col-span-7">
                        <img src={IMAGES.interiorWarm} alt="Booths under hanging lanterns" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                        <figcaption className="mt-2.5 text-sm text-paper/50">Booths under the lanterns.</figcaption>
                    </figure>
                    <figure className="col-span-6 md:col-span-5 md:mt-12 lg:mt-24">
                        <img src={IMAGES.kebabPlatter} alt="Kebabs on a wooden board" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                        <figcaption className="mt-2.5 text-sm text-paper/50">Kebabs, off the tandoor.</figcaption>
                    </figure>
                    <figure className="col-span-6 md:col-span-4 md:col-start-2 md:-mt-6 lg:-mt-16">
                        <img src={IMAGES.naanStack} alt="A stack of tandoori naan" loading="lazy" className="aspect-[4/5] w-full object-cover" />
                        <figcaption className="mt-2.5 text-sm text-paper/50">Naan, still warm.</figcaption>
                    </figure>
                    <figure className="col-span-12 md:col-span-6 md:col-start-7">
                        <img src={IMAGES.interiorBar} alt="Brassware on wooden shelves" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                        <figcaption className="mt-2.5 text-sm text-paper/50">Brass and wood, all through the room.</figcaption>
                    </figure>
                </div>
            </div>
        </section>
    )
}
