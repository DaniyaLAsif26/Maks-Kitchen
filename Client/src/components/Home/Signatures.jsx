import { useState } from 'react'

import VegMark from '../Common/VegMark'
import HandNote from '../Common/HandNote'
import { SIGNATURES } from '../../constants/signatures'
import { formatPrice } from '../../utils/price'
import { wrap } from '../../constants/layout'

/** "First time here?" - six dishes as a numbered list. On large screens the photo on the left
 *  follows whichever dish you point at; on phones each dish carries its own thumbnail. */
export default function Signatures() {
    const [active, setActive] = useState(0)

    return (
        <section id="order" className="scroll-mt-20 bg-ink py-16 text-paper sm:py-24 lg:py-28">
            <div className={wrap}>
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                    <h2 className="font-display text-4xl leading-[1.02] sm:text-6xl">
                        First time here?<br />
                        <span className="text-saffron">Order these.</span>
                    </h2>
                    <p className="max-w-sm text-paper/60">
                        The dishes people write about most in their reviews, plus a couple we’re proud of ourselves.
                    </p>
                </div>

                <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
                    <div className="relative hidden lg:block">
                        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-ink-soft">
                            {SIGNATURES.map(({ name, image }, i) => (
                                <img
                                    key={name}
                                    src={image}
                                    alt={i === active ? name : ''}
                                    loading="lazy"
                                    className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <ol className="border-b border-white/10">
                            {SIGNATURES.map(({ name, blurb, price, image, mentions, veg }, i) => (
                                <li
                                    key={name}
                                    onMouseEnter={() => setActive(i)}
                                    className={`grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 border-t border-white/10 py-6 transition-colors sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:gap-x-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_auto] lg:gap-x-5 lg:py-7 ${i === active ? 'lg:text-paper' : 'lg:text-paper/60'}`}
                                >
                                    <img src={image} alt="" loading="lazy" className="size-[4.5rem] object-cover sm:size-[8.5rem] lg:hidden" />
                                    <span className={`hidden pt-1 font-display text-2xl lg:block ${i === active ? 'text-saffron' : 'text-brass'}`}>{i + 1}</span>

                                    <div>
                                        <h3 className="font-display text-[1.4rem] leading-tight min-[380px]:text-2xl sm:text-[2rem] lg:text-[1.75rem] xl:text-[2rem]">
                                            {name}
                                            <VegMark veg={veg} className="ml-2.5 size-3.5 -translate-y-1 align-middle" />
                                        </h3>
                                        <p className="mt-1 font-semibold tabular-nums sm:hidden">{formatPrice(price)}</p>
                                        <p className="mt-2 max-w-md text-[15px] leading-relaxed text-paper/60">{blurb}</p>
                                        {mentions && (
                                            <p className="mt-2 font-hand text-base text-saffron min-[380px]:text-lg">named in {mentions} Google reviews</p>
                                        )}
                                    </div>

                                    <span className="hidden pt-1.5 font-semibold tabular-nums sm:block">{formatPrice(price)}</span>
                                </li>
                            ))}
                        </ol>
                        <HandNote tone="text-paper/50" className="mt-6 text-lg">
                            tell us if you like it less spicy
                        </HandNote>
                    </div>
                </div>
            </div>
        </section>
    )
}
