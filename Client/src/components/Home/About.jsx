import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { Jaali, archClip } from '../Common/SectionAccents'
import { IMAGES } from '../../constants/images'
import { CONTACT } from '../../constants/contact'
import { DISH_COUNT } from '../../constants/menu'
import { KNOWN_FOR } from '../../constants/signatures'
import { wrap } from '../../constants/layout'

const stats = [
    { value: DISH_COUNT, label: 'dishes on the menu' },
    { value: '3', label: 'cuisines: Mughlai, North Indian, Chinese' },
    { value: '11 hrs', label: 'open daily, 1 PM to midnight' },
    { value: CONTACT.costForTwo.replace(' for two', ''), label: 'approx. for two' },
]

/** "The dining room" - who they are, the ambience in words, key numbers and what they're known for. */
export default function About() {
    return (
        <section id="about" className={`${wrap} scroll-mt-24 py-20 sm:py-28`}>
            <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
                {/* Arched photo collage */}
                <div className="relative isolate mx-auto w-full max-w-md lg:max-w-none">
                    <div className={`relative aspect-[4/5] w-[82%] overflow-hidden ${archClip} border-[6px] border-white shadow-2xl shadow-ink/20`}>
                        <img src={IMAGES.interiorWarm} alt="Warm-lit dining room with lanterns" loading="lazy" className="size-full object-cover" />
                    </div>
                    <div className="absolute -bottom-6 right-0 aspect-square w-[46%] overflow-hidden rounded-full border-[6px] border-ivory shadow-2xl shadow-ink/25">
                        <img src={IMAGES.biryaniLift} alt="Biryani being served" loading="lazy" className="size-full object-cover" />
                    </div>
                    <div className="absolute -left-3 bottom-[18%] flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-ivory shadow-xl sm:-left-8">
                        <span className="grid size-10 place-items-center rounded-full bg-brass/15 text-brass">
                            <Icon name="lantern" className="size-5" />
                        </span>
                        <span className="text-xs leading-tight">
                            <span className="block font-display text-lg font-semibold">4th floor</span>
                            <span className="text-ivory/60">City-view dining</span>
                        </span>
                    </div>
                    <div aria-hidden="true" className="absolute -right-4 -top-6 -z-10 size-40 overflow-hidden rounded-3xl bg-sand">
                        <Jaali className="text-brass-dark/30" size={32} />
                    </div>
                </div>

                <div>
                    <SectionHeading
                        eyebrow="The dining room"
                        icon="sofa"
                        title="A fine-dining room, four floors above Mehdipatnam"
                    />
                    <div className="mt-6 space-y-4 leading-relaxed text-ink/70">
                        <p>
                            Step out of the lift into deep navy velvet booths, mosaic-topped tables and cream jaali
                            screens, with brass lanterns glowing on every table and the lights of the PVNR Expressway
                            through the windows.
                        </p>
                        <p>
                            The kitchen cooks across three cuisines: slow-cooked dum biryani and Mughlai gravies, kebabs
                            fresh from the tandoor, and wok-tossed Indo-Chinese starters. Bring the whole family; there’s
                            something on the menu for everyone.
                        </p>
                    </div>

                    <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10">
                        {stats.map(({ value, label }) => (
                            <div key={label} className="bg-ivory p-5">
                                <dt className="sr-only">{label}</dt>
                                <dd className="font-display text-4xl font-semibold text-ink">{value}</dd>
                                <dd className="mt-1 text-sm text-ink/60">{label}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">Diners say it’s known for</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                            {KNOWN_FOR.map((k) => (
                                <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-sm font-medium text-ivory">
                                    <Icon name="check" className="size-3.5 text-brass-light" />{k}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
