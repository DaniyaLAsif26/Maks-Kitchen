import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import Logo from '../../Logo/Logo'
import Icon from '../../Icon/Icon'
import { CONTACT, tel, LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'
import { navLinks } from '../../../constants/navigation'

export default function UserNavbar() {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    // Escape closes the phone menu
    useEffect(() => {
        if (!open) return
        const onKey = (e) => e.key === 'Escape' && setOpen(false)
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-paper">
                <div className={`${wrap} flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]`}>
                    <Link to="/" onClick={close} aria-label="Mak's Kitchen home" className="shrink-0">
                        <span className="sm:hidden"><Logo size="sm" /></span>
                        <span className="hidden sm:block"><Logo size="md" /></span>
                    </Link>

                    <nav className="hidden items-center gap-7 text-[15px] lg:flex xl:gap-9">
                        {navLinks.map(({ label, to }) => (
                            <Link key={to} to={to} className="text-paper/75 transition hover:text-saffron">
                                {label}
                            </Link>
                        ))}
                        <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="text-paper/75 transition hover:text-saffron">
                            Order online ↗︎
                        </a>
                    </nav>

                    <div className="flex items-center gap-2.5 sm:gap-3">
                        <Link to="/#book" onClick={close} className="hidden rounded-md bg-saffron px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-yellow-400 sm:block">
                            Book a table
                        </Link>

                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            aria-expanded={open}
                            aria-controls="phone-menu"
                            className="flex h-11 items-center gap-2 rounded-md border border-white/20 px-3.5 text-sm font-medium lg:hidden"
                        >
                            <Icon name={open ? 'close' : 'menu'} className="size-4.5" />
                            {open ? 'Close' : 'Menu'}
                        </button>
                    </div>
                </div>

                {/* Phone and tablet menu: a full-width panel under the bar */}
                {open && (
                    <nav id="phone-menu" className="border-t border-white/10 bg-ink lg:hidden">
                        <div className={`${wrap} py-3`}>
                            {navLinks.map(({ label, to }) => (
                                <Link key={to} to={to} onClick={close} className="block border-b border-white/10 py-3.5 text-lg text-paper/90 active:text-saffron">
                                    {label}
                                </Link>
                            ))}
                            <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" onClick={close} className="block border-b border-white/10 py-3.5 text-lg text-paper/90 active:text-saffron">
                                Order online on Zomato ↗︎
                            </a>
                            <a href={tel} className="mt-4 mb-2 block font-semibold text-saffron">
                                Call us: {CONTACT.phone}
                            </a>
                        </div>
                    </nav>
                )}
            </header>

            {/* Dims the page behind the open menu; tapping it closes the menu */}
            {open && <div aria-hidden="true" onClick={close} className="fixed inset-0 z-30 bg-black/50 lg:hidden" />}
        </>
    )
}
