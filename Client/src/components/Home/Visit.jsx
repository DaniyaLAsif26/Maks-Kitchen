import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import useOpenStatus from '../../hooks/useOpenStatus'
import { CONTACT, tel, directions, mapEmbed, LINKS } from '../../constants/contact'
import { wrap } from '../../constants/layout'

/** "Visit us" - live open status, address, phone and an embedded Google map. */
export default function Visit() {
    const { isOpen, text } = useOpenStatus()

    const rows = [
        { icon: 'pin', label: 'Address', value: CONTACT.fullAddress },
        { icon: 'clock', label: 'Hours', value: 'Every day · 1:00 PM – 12:00 AM' },
        { icon: 'phone', label: 'Phone', value: CONTACT.phone, href: tel },
        { icon: 'instagram', label: 'Instagram', value: CONTACT.instagramHandle, href: LINKS.instagram, external: true },
    ]

    return (
        <section id="visit" className={`${wrap} scroll-mt-24 py-20 sm:py-28`}>
            <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-xl shadow-ink/5 ring-1 ring-ink/5 lg:grid-cols-[1fr_1.2fr]">
                <div className="p-6 sm:p-10 lg:p-12">
                    <SectionHeading eyebrow="Visit us" icon="pin" title="Find us in Mehdipatnam" />

                    <p className={`mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-chilli'}`}>
                        <span className={`size-2 rounded-full ${isOpen ? 'animate-pulse bg-emerald-500' : 'bg-chilli'}`} />{text}
                    </p>

                    <dl className="mt-8 space-y-5">
                        {rows.map(({ icon, label, value, href, external }) => (
                            <div key={label} className="flex gap-4">
                                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sand text-brass-dark">
                                    <Icon name={icon} className="size-5" />
                                </span>
                                <div>
                                    <dt className="text-xs font-semibold uppercase tracking-wider text-ink/45">{label}</dt>
                                    <dd className="mt-0.5 text-ink">
                                        {href
                                            ? <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="font-semibold transition hover:text-brass-dark">{value}</a>
                                            : value}
                                    </dd>
                                </div>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <a href={directions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-navy">
                            <Icon name="pin" className="size-4" />Get directions
                        </a>
                        <a href={tel} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink ring-1 ring-ink/15 transition hover:ring-brass">
                            <Icon name="phone" className="size-4" />Call now
                        </a>
                    </div>
                </div>

                <div className="relative min-h-[360px] bg-sand">
                    <iframe
                        title="Mak's Kitchen on Google Maps"
                        src={mapEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 size-full border-0 grayscale-[30%] sepia-[15%]"
                    />
                </div>
            </div>
        </section>
    )
}
