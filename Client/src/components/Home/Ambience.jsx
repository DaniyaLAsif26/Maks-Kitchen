import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { Jaali, archClip } from '../Common/SectionAccents'
import { IMAGES } from '../../constants/images'
import { CONTACT, LINKS } from '../../constants/contact'
import { wrap } from '../../constants/layout'

// Photo mosaic - `span` sets how many grid cells each one covers on large screens
const photos = [
    { src: IMAGES.interiorWarm, alt: 'Lantern-lit dining room', span: 'lg:col-span-2 lg:row-span-2', arch: true },
    { src: IMAGES.kebabPlatter, alt: 'Kebab platter fresh from the tandoor' },
    { src: IMAGES.naanStack, alt: 'Tandoori naan' },
    { src: IMAGES.interiorBar, alt: 'Dining room details' },
    { src: IMAGES.haryaliKebab, alt: 'Haryali kebab with mint chutney' },
]

const details = [
    { icon: 'sofa', title: 'Navy velvet booths', text: 'Deep, private booths made for long family dinners.' },
    { icon: 'lantern', title: 'Brass lanterns & jaali', text: 'Warm lantern light through cream lattice screens.' },
    { icon: 'pin', title: 'City views', text: 'Fourth-floor windows over the PVNR Expressway lights.' },
]

/** "Ambience" - the dining room in photos, on the navy of the restaurant's booths. */
export default function Ambience() {
    return (
        <section id="ambience" className="relative scroll-mt-24 overflow-hidden bg-navy-deep py-20 text-ivory sm:py-28">
            <div aria-hidden="true" className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]">
                <Jaali className="text-brass/10" size={60} />
            </div>

            <div className={`${wrap} relative`}>
                <SectionHeading
                    dark
                    eyebrow="Ambience"
                    icon="lantern"
                    title="Navy velvet, brass lanterns, city lights"
                    text="A dining room made for celebrations, family dinners and evenings that run late."
                    action={
                        <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/5 px-5 py-2.5 text-sm font-semibold text-ivory ring-1 ring-ivory/15 transition hover:ring-brass-light/60">
                            <Icon name="instagram" className="size-4" />Follow {CONTACT.instagramHandle}
                        </a>
                    }
                />

                <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] lg:grid-cols-4">
                    {photos.map(({ src, alt, span = '', arch }) => (
                        <figure key={alt} className={`group relative overflow-hidden ${arch ? `col-span-2 row-span-2 ${archClip}` : 'rounded-2xl'} ${span}`}>
                            <img src={src} alt={alt} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
                            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-ivory/90 opacity-0 transition group-hover:opacity-100">
                                {alt}
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <ul className="mt-12 grid gap-4 sm:grid-cols-3">
                    {details.map(({ icon, title, text }) => (
                        <li key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brass/15 text-brass-light">
                                <Icon name={icon} className="size-5" />
                            </span>
                            <span>
                                <span className="block font-display text-xl font-semibold">{title}</span>
                                <span className="mt-1 block text-sm text-ivory/60">{text}</span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
