import useOpenStatus from '../../hooks/useOpenStatus'
import { CONTACT, tel, directions, mapEmbed } from '../../constants/contact'
import { wrap } from '../../constants/layout'

// From the restaurant's Zomato and Google listings - check with them before launch
const goodToKnow = [
    ['Parking', 'Free, at the building'],
    ['Seating', 'Booths and family tables'],
    ['Children', 'Very welcome'],
    ['Vegetarian', 'A full veg section, Indian and Chinese'],
    ['Access', 'Step-free entry'],
    ['Wi-Fi', 'Available'],
    ['Payment', 'Cash, cards and digital payments'],
    ['Delivery', 'On Zomato, or call us for takeaway'],
]

/** "Finding us" - directions in plain words, hours, practical details and the map. */
export default function Visit() {
    const { isOpen, text } = useOpenStatus()

    return (
        <section id="visit" className="scroll-mt-20 bg-paper py-14 sm:py-24 lg:py-28">
            {/* Phones: address and hours, then the map, then the details. Laptops: words left, map right. */}
            <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12`}>
                <div className="lg:col-span-5">
                    <h2 className="font-display text-[2.75rem] leading-none text-ink sm:text-6xl">Finding us</h2>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75 sm:mt-6">
                        We’re on the 4th floor of 10-3-76, above KFC, opposite Pillar No. 3 on the PVNR Expressway
                        in Mehdipatnam.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
                        <a href={directions} target="_blank" rel="noreferrer" className="py-1.5 text-chilli underline underline-offset-4">Get directions ↗︎</a>
                        <a href={tel} className="py-1.5 text-chilli underline underline-offset-4">{CONTACT.phone}</a>
                    </div>

                    <h3 className="mt-9 text-xs font-semibold uppercase tracking-wider text-ink/45 sm:mt-12">Hours</h3>
                    <p className="mt-2 text-lg font-medium text-ink">{CONTACT.hours}</p>
                    <p className={`text-[15px] ${isOpen ? 'text-emerald-700' : 'text-chilli'}`}>{text}.</p>
                </div>

                <div className="relative -mx-4 h-80 border-y border-ink/15 bg-sand sm:mx-0 sm:h-[26rem] sm:border lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:h-auto lg:min-h-[440px]">
                    <iframe
                        title="Mak's Kitchen on Google Maps"
                        src={mapEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 size-full border-0"
                    />
                </div>

                <div className="lg:col-span-5 lg:col-start-1">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink/45">Good to know</h3>
                    <dl className="mt-3 border-t border-ink/15 text-[15px] md:grid md:grid-cols-2 md:gap-x-10 lg:block">
                        {goodToKnow.map(([term, detail]) => (
                            <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-ink/15 py-2.5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                                <dt className="text-ink/55">{term}</dt>
                                <dd className="text-ink">{detail}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
