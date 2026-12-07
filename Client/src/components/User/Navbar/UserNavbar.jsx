import { Link } from 'react-router-dom'

import Logo from '../../Logo/Logo'
import Icon from '../../Icon/Icon'
import useOpenStatus from '../../../hooks/useOpenStatus'
import { CONTACT, tel, directions, LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'
import { navLinks } from '../../../constants/navigation'

// Close the mobile <details> menu once a link is picked
const closeMenu = (e) => e.currentTarget.closest('details')?.removeAttribute('open')

function TopBar() {
    const { isOpen, text } = useOpenStatus()

    return (
        <div className="hidden border-b border-white/5 bg-ink text-xs text-ivory/60 sm:block">
            <div className={`${wrap} flex h-9 items-center justify-between gap-4`}>
                <div className="flex items-center gap-5">
                    <span className="flex items-center gap-2">
                        <span className={`size-1.5 rounded-full ${isOpen ? 'bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400' : 'bg-chilli'}`} />
                        <span className="font-medium text-ivory/85">{text}</span>
                    </span>
                    <a href={directions} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 transition hover:text-brass-light lg:flex">
                        <Icon name="pin" className="size-3.5" />{CONTACT.address}
                    </a>
                </div>
                <div className="flex items-center gap-5">
                    <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 transition hover:text-brass-light md:flex">
                        <Icon name="instagram" className="size-3.5" />{CONTACT.instagramHandle}
                    </a>
                    <a href={tel} className="flex items-center gap-1.5 font-medium text-ivory transition hover:text-brass-light">
                        <Icon name="phone" className="size-3.5" />{CONTACT.phone}
                    </a>
                </div>
            </div>
        </div>
    )
}

export default function UserNavbar() {
    return (
        <>
            <TopBar />

            <header className="sticky top-0 z-40 border-b border-brass/15 bg-ink/90 text-ivory backdrop-blur-md">
                <div className={`${wrap} flex h-16 items-center justify-between gap-4 sm:h-18`}>
                    <Link to="/" aria-label="Mak's Kitchen home" className="shrink-0">
                        <span className="sm:hidden"><Logo size="sm" /></span>
                        <span className="hidden sm:block"><Logo size="md" /></span>
                    </Link>

                    <nav className="hidden items-center gap-1 lg:flex">
                        {navLinks.map(({ label, to }) => (
                            <Link key={to} to={to} className="rounded-full px-4 py-2 text-sm font-medium text-ivory/70 transition hover:bg-white/5 hover:text-brass-light">
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-ivory ring-1 ring-ivory/20 transition hover:ring-brass-light/60 md:flex">
                            <Icon name="bag" className="size-4" />Order online
                        </a>
                        <Link to="/#reserve" className="hidden items-center gap-2 rounded-full bg-brass px-5 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-brass/20 transition hover:bg-brass-light sm:flex">
                            <Icon name="calendar" className="size-4" />Reserve a table
                        </Link>

                        {/* Mobile menu */}
                        <details className="group relative lg:hidden">
                            <summary aria-label="Menu" className="grid size-10 cursor-pointer list-none place-items-center rounded-full text-ivory/80 ring-1 ring-ivory/15 transition hover:bg-white/5 [&::-webkit-details-marker]:hidden">
                                <Icon name="menu" className="size-5 group-open:hidden" />
                                <Icon name="close" className="hidden size-5 group-open:block" />
                            </summary>
                            <nav className="absolute right-0 top-13 w-64 rounded-2xl border border-brass/20 bg-ink-soft p-2 shadow-2xl shadow-black/50">
                                {navLinks.map(({ label, to }) => (
                                    <Link key={to} to={to} onClick={closeMenu} className="block rounded-xl px-4 py-3 text-sm font-medium text-ivory/80 transition hover:bg-white/5 hover:text-brass-light">
                                        {label}
                                    </Link>
                                ))}
                                <div className="mt-1 grid gap-1 border-t border-white/10 pt-2">
                                    <Link to="/#reserve" onClick={closeMenu} className="flex items-center gap-2 rounded-xl bg-brass px-4 py-3 text-sm font-semibold text-ink">
                                        <Icon name="calendar" className="size-4" />Reserve a table
                                    </Link>
                                    <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-ivory transition hover:bg-white/5">
                                        <Icon name="bag" className="size-4" />Order online
                                    </a>
                                </div>
                            </nav>
                        </details>
                    </div>
                </div>
            </header>
        </>
    )
}
