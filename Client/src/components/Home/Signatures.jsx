import { Link } from 'react-router-dom'

import Icon from '../Icon/Icon'
import VegMark from '../Common/VegMark'
import SectionHeading from '../Common/SectionHeading'
import { Jaali } from '../Common/SectionAccents'
import { SIGNATURES } from '../../constants/signatures'
import { formatPrice } from '../../utils/price'
import { wrap } from '../../constants/layout'

function MentionBadge({ mentions }) {
    if (!mentions) return null
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1 text-[11px] font-semibold text-brass-light ring-1 ring-brass/30 backdrop-blur">
            <Icon name="chat" className="size-3.5" />Named in {mentions} Google reviews
        </span>
    )
}

function DishCard({ dish, feature = false }) {
    const { name, blurb, price, image, mentions, veg } = dish
    return (
        <article className={`group relative isolate flex overflow-hidden rounded-3xl bg-ink-soft ring-1 ring-white/10 ${feature ? 'min-h-[440px] sm:col-span-2 lg:row-span-2' : 'min-h-[280px] sm:last:col-span-2 lg:last:col-span-1'}`}>
            <img src={image} alt={name} loading="lazy" className="absolute inset-0 -z-10 size-full object-cover transition duration-700 group-hover:scale-105" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/0" />

            <div className="absolute left-4 top-4"><MentionBadge mentions={mentions} /></div>

            <div className="mt-auto w-full p-6">
                <div className="flex items-end justify-between gap-4">
                    <h3 className={`flex items-center gap-2.5 font-display font-semibold leading-tight text-ivory ${feature ? 'text-3xl sm:text-5xl' : 'text-2xl'}`}>
                        <VegMark veg={veg} className={feature ? 'size-4' : 'size-3.5'} />
                        {name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-brass px-3 py-1 text-sm font-bold text-ink">{formatPrice(price)}</span>
                </div>
                <p className={`mt-2 text-sm leading-relaxed text-ivory/70 ${feature ? 'max-w-md sm:text-base' : ''}`}>{blurb}</p>
            </div>
        </article>
    )
}

/** "House signatures" - the dishes diners mention most, on a dark band like their Instagram grid. */
export default function Signatures() {
    const [feature, ...rest] = SIGNATURES

    return (
        <section id="signatures" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 sm:py-28">
            <div aria-hidden="true" className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]">
                <Jaali className="text-brass/[0.06]" size={60} />
            </div>

            <div className={`${wrap} relative`}>
                <SectionHeading
                    dark
                    eyebrow="House signatures"
                    icon="flame"
                    title="The dishes Hyderabad keeps coming back for"
                    text="Picked from what diners name most in their reviews, and what the kitchen is proudest of."
                    action={
                        <Link to="/#menu" className="group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ivory ring-1 ring-ivory/20 transition hover:ring-brass-light/60">
                            Full menu<Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
                        </Link>
                    }
                />

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(250px,auto)]">
                    <DishCard dish={feature} feature />
                    {rest.map((dish) => <DishCard key={dish.name} dish={dish} />)}
                </div>
            </div>
        </section>
    )
}
