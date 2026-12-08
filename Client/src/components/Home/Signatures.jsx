import { useState } from 'react'

import VegMark from '../Common/VegMark'
import HandNote from '../Common/HandNote'
import { SIGNATURES } from '../../constants/signatures'
import { wrap } from '../../constants/layout'

/** "Signature dishes" - six dishes as a numbered list on cream, after the dark hero. On laptops the
 *  photo on the left follows whichever dish you point at; phones and tablets get a thumbnail per dish. */
export default function Signatures() {
    const [active, setActive] = useState(0)

    return (
        <section id="order" className="scroll-mt-20 bg-paper py-16 text-ink sm:py-24 lg:py-28">
            <div className={wrap}>
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                    <h2 className="font-display text-4xl leading-[1.02] sm:text-6xl">
                        Our signature<br />
                        <span className="text-chilli">dishes.</span>
                    </h2>
                    <p className="max-w-sm text-ink/60">
                        The dishes our guests mention most often in their reviews, alongside the house specialities of our kitchen.
                    </p>
                </div>

                <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
                    <div className="relative hidden lg:block">
                        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-sand">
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
                        <ol className="border-b border-ink/15">
                            {SIGNATURES.map(({ name, blurb, image, veg }, i) => (
                                <li
                                    key={name}
                                    onMouseEnter={() => setActive(i)}
                                    className={`grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 border-t border-ink/15 py-5 transition-colors sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-x-6 sm:py-6 lg:grid-cols-[2.5rem_minmax(0,1fr)] lg:items-start lg:gap-x-5 lg:py-7 ${i === active ? 'lg:text-ink' : 'lg:text-ink/50'}`}
                                >
                                    <img src={image} alt="" loading="lazy" className="size-[4.5rem] object-cover sm:size-[8.5rem] lg:hidden" />
                                    <span className={`hidden pt-1 font-display text-2xl lg:block ${i === active ? 'text-chilli' : 'text-brass'}`}>{i + 1}</span>

                                    <div>
                                        <h3 className="font-display text-[1.4rem] leading-tight min-[380px]:text-2xl sm:text-[2rem] lg:text-[1.75rem] xl:text-[2rem]">
                                            {name}
                                            <VegMark veg={veg} className="ml-2.5 size-3.5 -translate-y-1 align-middle" />
                                        </h3>
                                        <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-ink/60 sm:mt-2">{blurb}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <HandNote tone="text-chilli" className="mt-6 text-lg">
                            spice levels adjusted on request
                        </HandNote>
                    </div>
                </div>
            </div>
        </section>
    )
}
