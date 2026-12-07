import { useMemo, useState } from 'react'

import Icon from '../../Icon/Icon'
import VegMark from '../../Common/VegMark'
import SectionHeading from '../../Common/SectionHeading'
import { Jaali } from '../../Common/SectionAccents'
import MenuItem from './MenuItem'
import { MENU, DISH_COUNT } from '../../../constants/menu'
import { LINKS } from '../../../constants/contact'
import { wrap } from '../../../constants/layout'

function CategoryTabs({ active, onSelect }) {
    return (
        <div role="tablist" aria-label="Menu sections" className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0">
            {MENU.map(({ id, title, subtitle, icon }) => {
                const selected = id === active
                return (
                    <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => onSelect(id)}
                        className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition lg:py-3 ${selected ? 'bg-ink text-ivory shadow-lg shadow-ink/20' : 'bg-white/70 text-ink ring-1 ring-ink/10 hover:bg-white lg:bg-transparent lg:ring-0 lg:hover:bg-white/70'}`}
                    >
                        <span className={`hidden size-9 shrink-0 place-items-center rounded-xl lg:grid ${selected ? 'bg-brass/20 text-brass-light' : 'bg-sand text-brass-dark'}`}>
                            <Icon name={icon} className="size-4.5" />
                        </span>
                        <span className="leading-tight">
                            <span className="block whitespace-nowrap text-sm font-semibold">{title}</span>
                            <span className={`hidden text-xs lg:block ${selected ? 'text-ivory/55' : 'text-ink/50'}`}>{subtitle}</span>
                        </span>
                    </button>
                )
            })}
        </div>
    )
}

function CategoryBanner({ category, count, vegOnly }) {
    return (
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-8 text-ivory sm:px-8">
            <img src={category.image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/10" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brass-light">{category.subtitle}</p>
            <h3 className="mt-2 font-display text-4xl font-semibold leading-none sm:text-5xl">{category.title}</h3>
            <p className="mt-3 max-w-md text-sm text-ivory/70">{category.note}</p>
            <p className="mt-4 text-xs text-ivory/50">{count} {vegOnly ? 'veg ' : ''}{count === 1 ? 'dish' : 'dishes'}</p>
        </div>
    )
}

/** "The menu" - tabbed by the restaurant's own section names, with search and a veg-only filter. */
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
        <section id="menu" className="relative scroll-mt-24 overflow-hidden bg-sand py-20 sm:py-28">
            <Jaali className="text-brass-dark/[0.07]" size={48} />

            <div className={`${wrap} relative`}>
                <SectionHeading
                    center
                    eyebrow="The menu"
                    icon="bowl"
                    title={`${DISH_COUNT} dishes, three cuisines`}
                    text="From the tandoor, the dum handi and the wok. Browse by section or search for a favourite."
                />

                {/* Search + veg filter */}
                <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
                    <label className="relative flex-1">
                        <span className="sr-only">Search the menu</span>
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-ink/40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search biryani, kebab, paneer…"
                            className="w-full rounded-full border border-ink/10 bg-white py-3 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-ink/40 focus:border-brass focus:ring-4 focus:ring-brass/20"
                        />
                    </label>
                    <button
                        type="button"
                        aria-pressed={vegOnly}
                        onClick={() => setVegOnly((v) => !v)}
                        className={`inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold transition ${vegOnly ? 'bg-emerald-700 text-white' : 'bg-white text-ink ring-1 ring-ink/10 hover:ring-emerald-600/40'}`}
                    >
                        <VegMark veg />Veg only
                        <span className={`relative h-5 w-9 rounded-full transition ${vegOnly ? 'bg-white/30' : 'bg-ink/15'}`}>
                            <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${vegOnly ? 'left-4.5' : 'left-0.5'}`} />
                        </span>
                    </button>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-10">
                    <div className={`min-w-0 ${q ? 'pointer-events-none opacity-40' : ''}`}>
                        <div className="lg:sticky lg:top-28">
                            <CategoryTabs active={active} onSelect={setActive} />
                        </div>
                    </div>

                    <div role="tabpanel" aria-live="polite" className="min-w-0 rounded-[2rem] bg-ivory p-3 shadow-xl shadow-ink/5 ring-1 ring-ink/5 sm:p-4">
                        {q
                            ? <div className="px-4 pt-4 sm:px-5"><p className="text-sm text-ink/60">{items.length} {items.length === 1 ? 'dish matches' : 'dishes match'} “{query.trim()}”</p></div>
                            : <CategoryBanner category={category} count={items.length} vegOnly={vegOnly} />}

                        {items.length > 0 ? (
                            <ul className="grid gap-x-10 divide-y divide-ink/5 px-4 pb-2 pt-2 sm:px-5 md:grid-cols-2 md:divide-y-0 lg:grid-cols-1 lg:divide-y xl:grid-cols-2 xl:divide-y-0">
                                {items.map((item) => <MenuItem key={`${item.category ?? ''}${item.name}`} item={item} category={item.category} />)}
                            </ul>
                        ) : (
                            <div className="px-6 py-14 text-center">
                                <p className="font-display text-2xl font-semibold text-ink">No dishes found</p>
                                <p className="mt-2 text-sm text-ink/60">Try another name, or ask our team. The kitchen can usually customise a dish for you.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center gap-3 text-center">
                    <a href={LINKS.zomatoOrder} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-chilli px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-chilli/25 transition hover:bg-red-700">
                        <Icon name="bag" className="size-4" />Order for home delivery on Zomato
                    </a>
                    <p className="text-xs text-ink/50">Prices in ₹, exclusive of taxes. Dishes and prices may change.</p>
                </div>
            </div>
        </section>
    )
}
