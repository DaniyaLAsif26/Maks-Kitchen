import { Link } from 'react-router-dom'

import Logo from '../../Logo/Logo'
import Icon from '../../Icon/Icon'
import { Jaali } from '../../Common/SectionAccents'
import { CONTACT, tel, directions, LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'
import { navLinks } from '../../../constants/navigation'

const year = new Date().getFullYear()

const orderLinks = [
    ['Order on Zomato', LINKS.zomatoOrder],
    ['Zomato page', LINKS.zomato],
    ['Instagram', LINKS.instagram],
]

export default function UserFooter() {
    return (
        <footer className="relative overflow-hidden bg-ink pb-20 text-ivory/60 lg:pb-0">
            <Jaali className="text-brass/[0.05]" size={64} />

            <div className={`${wrap} relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr]`}>
                <div>
                    <Logo size="lg" />
                    <p className="mt-6 max-w-xs font-display text-xl italic leading-snug text-ivory/80">
                        “{CONTACT.tagline}.”
                    </p>
                    <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ivory ring-1 ring-ivory/15 transition hover:ring-brass-light/60">
                        <Icon name="instagram" className="size-4" />{CONTACT.instagramHandle}
                    </a>
                </div>

                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">Explore</h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        {navLinks.map(({ label, to }) => (
                            <li key={to}><Link to={to} className="transition hover:text-brass-light">{label}</Link></li>
                        ))}
                        <li><Link to="/#reserve" className="transition hover:text-brass-light">Reserve a table</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">Order & follow</h3>
                    <ul className="mt-5 space-y-3 text-sm">
                        {orderLinks.map(([label, href]) => (
                            <li key={label}>
                                <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-brass-light">
                                    {label}<Icon name="external" className="size-3.5 opacity-60" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-brass">Visit</h3>
                    <ul className="mt-5 space-y-4 text-sm">
                        <li className="flex gap-3">
                            <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-brass" />
                            <span>
                                {CONTACT.fullAddress}
                                <a href={directions} target="_blank" rel="noreferrer" className="mt-1.5 block font-semibold text-brass-light transition hover:text-ivory">Get directions →</a>
                            </span>
                        </li>
                        <li><a href={tel} className="flex gap-3 transition hover:text-brass-light"><Icon name="phone" className="mt-0.5 size-4 shrink-0 text-brass" />{CONTACT.phone}</a></li>
                        <li className="flex gap-3"><Icon name="clock" className="mt-0.5 size-4 shrink-0 text-brass" />{CONTACT.hours}</li>
                    </ul>
                </div>
            </div>

            <div className="relative border-t border-white/10">
                <div className={`${wrap} flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between`}>
                    <p>© {year} {CONTACT.name}, Mehdipatnam, Hyderabad. All rights reserved.</p>
                    <p>Prices in ₹, exclusive of taxes. Cash, cards & digital payments accepted.</p>
                </div>
            </div>
        </footer>
    )
}
