import { useMemo, useState } from 'react'

import MenuItem from './MenuItem'
import { MENU } from '../../../constants/menu'
import { LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'

/** The menu, laid out like the printed card on the table: section names along the top,
 *  dishes with dotted leaders, plus a search box and a vegetarian-only switch. */
export default function MenuExplorer() {
    const [active, setActive] = useState(MENU[0].id)
    const [query, setQuery] = useState('')
    const [vegOnly, setVegOnly] = useState(false)

    const q = query.trim().toLowerCase()
    const category = MENU.find((c) => c.id === active)

    // Searching looks across every section; otherwise show the selected one
    const items = useMemo(() => {
        const keep = (i) => (!vegOnly || i.veg) && (!q || i.name.toLowerCase().includes(q))
        if (q) return MENU.flatMap((c) => c.items.filter(keep).map((i) => ({ ...i, category: c.title })))
        return category.items.filter(keep)
    }, [q, vegOnly, category])

    return (
        <section id="menu" className="scroll-mt-20 bg-sand py-12 sm:py-24 lg:py-28">
            <div className={wrap}>
                <div className="-mx-4 max-w-5xl bg-paper p-1.5 sm:mx-auto shadow-[0_2px_0_rgba(21,17,14,0.06),0_20px_40px_-24px_rgba(21,17,14,0.35)] sm:p-2.5">
                    <div className="border-[5px] border-double border-ink/25 px-4 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12 lg:px-16">
                        <header className="text-center">
                            <p className="font-script text-2xl text-chilli">Mak’s Kitchen</p>
                            <h2 className="mt-1 font-display text-5xl leading-none text-ink sm:text-6xl">Menu</h2>
                            <p className="mt-3 text-sm text-ink/55">All prices in rupees, exclusive of taxes. Vegetarian dishes are marked in green.</p>
                        </header>

                        {/* Search + veg switch */}
                        <div className="mt-9 flex flex-col gap-3 border-y border-ink/15 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <label className="flex flex-1 items-center gap-2.5">
                                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4.5 shrink-0 text-ink/40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                                <span className="sr-only">Search the menu</span>
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search dishes, e.g. mutton or naan"
                                    className="w-full bg-transparent py-1.5 text-base text-ink outline-none placeholder:text-ink/40"
                                />
                            </label>
                            <label className="flex cursor-pointer items-center gap-2.5 py-1 text-[15px] text-ink">
                                <input
                                    type="checkbox"
                                    checked={vegOnly}
                                    onChange={(e) => setVegOnly(e.target.checked)}
                                    className="size-4.5 accent-emerald-700"
                                />
                                Vegetarian only
                            </label>
                        </div>

                        {/* Section names: one swipeable row on phones, wrapped and centred from tablets up */}
                        <nav
                            aria-label="Menu sections"
                            className={`-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 text-[15px] scrollbar-none [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-2.5rem),transparent)] sm:mx-0 sm:mt-6 sm:flex-wrap sm:justify-center sm:gap-1 sm:overflow-visible sm:px-0 sm:[mask-image:none] ${q ? 'opacity-40' : ''}`}
                        >
                            {MENU.map(({ id, title }) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={id === active && !q}
                                    onClick={(e) => {
                                        setActive(id)
                                        setQuery('')
                                        e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
                                    }}
                                    className={`shrink-0 whitespace-nowrap rounded-sm border px-3.5 py-2 transition sm:px-2.5 sm:py-1 ${id === active && !q ? 'border-ink bg-ink text-paper' : 'border-ink/15 text-ink/70 hover:text-chilli sm:border-transparent'}`}
                                >
                                    {title}
                                </button>
                            ))}
                        </nav>

                        <div aria-live="polite">
                            {q ? (
                                <p className="mt-10 text-center text-ink/60">
                                    {items.length} {items.length === 1 ? 'dish matches' : 'dishes match'} “{query.trim()}”
                                </p>
                            ) : (
                                <div className="mt-9 text-center sm:mt-12">
                                    <h3 className="font-display text-[2rem] leading-none text-ink sm:text-[2.75rem]">{category.title}</h3>
                                    {category.subtitle && (
                                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">{category.subtitle}</p>
                                    )}
                                    <p className="mt-1.5 text-[15px] text-ink/60">{category.note}</p>
                                </div>
                            )}

                            {items.length > 0 ? (
                                <ul className="mx-auto mt-6 grid max-w-4xl gap-x-12 sm:mt-8 md:grid-cols-2 lg:gap-x-14">
                                    {items.map((item) => <MenuItem key={`${item.category ?? ''}${item.name}`} item={item} category={item.category} />)}
                                </ul>
                            ) : (
                                <p className="mx-auto mt-10 max-w-sm text-center text-ink/60">
                                    {q
                                        ? 'No dishes match your search. Please call us to ask about anything not listed.'
                                        : 'There are no vegetarian dishes in this section. See Paneer Ka Khazana for vegetarian mains.'}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <p className="mt-8 px-2 text-center text-ink/70">
                    Delivery is available{' '}
                    <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="font-semibold text-chilli underline underline-offset-4">
                        through Zomato ↗︎
                    </a>
                </p>
            </div>
        </section>
    )
}
