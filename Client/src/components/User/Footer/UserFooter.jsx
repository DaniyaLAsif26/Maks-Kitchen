import { Link } from 'react-router-dom'

import Logo from '../../Logo/Logo'
import Jaali from '../../Common/Jaali'
import { CONTACT, tel, directions, LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'
import { navLinks } from '../../../constants/navigation'

const year = new Date().getFullYear()

export default function UserFooter() {
    return (
        <footer className="bg-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-[15px] text-paper/60 lg:pb-0">
            {/* Carved lattice band, like the screens in the dining room */}
            <div aria-hidden="true" className="relative h-7 border-b border-white/10 bg-ink-soft">
                <Jaali className="text-brass/35" size={28} />
            </div>

            <div className={`${wrap} grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}>
                <div>
                    <Logo size="lg" />
                    <p className="mt-5 max-w-xs leading-relaxed">
                        {CONTACT.tagline}. Mughlai, North Indian and Chinese in Mehdipatnam, Hyderabad.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-paper">Visit</h3>
                    <p className="mt-3 max-w-xs leading-relaxed">{CONTACT.fullAddress}</p>
                    <p className="mt-3">{CONTACT.hours}</p>
                    <a href={directions} target="_blank" rel="noreferrer" className="mt-3 inline-block text-saffron hover:underline">Get directions ↗︎</a>
                </div>

                <div>
                    <h3 className="font-semibold text-paper">Get in touch</h3>
                    <ul className="mt-3 space-y-2">
                        <li><a href={tel} className="hover:text-saffron">{CONTACT.phone}</a></li>
                        <li><a href={LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-saffron">Instagram {CONTACT.instagramHandle}</a></li>
                        <li><a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="hover:text-saffron">Order on Zomato</a></li>
                        <li><Link to="/#book" className="hover:text-saffron">Book a table</Link></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className={`${wrap} flex flex-col gap-2 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between`}>
                    <p>© {year} {CONTACT.name}, Hyderabad</p>
                    <nav className="flex flex-wrap gap-x-5 gap-y-1">
                        {navLinks.map(({ label, to }) => (
                            <Link key={to} to={to} className="hover:text-paper">{label}</Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    )
}
