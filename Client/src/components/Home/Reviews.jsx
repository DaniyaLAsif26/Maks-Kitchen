import { directions, LINKS } from '../../constants/contact'
import { wrap } from '../../constants/layout'

// Dishes named most often in Google reviews (Dec 2026)
const mentions = [
    { dish: 'Thread Chicken', count: 92 },
    { dish: 'Apricot Delight', count: 38 },
    { dish: 'Apollo Fish', count: 23 },
    { dish: 'Zafrani Mutton Biryani', count: 22 },
]

/** Real public ratings and what reviewers mention, set as plain type rather than quote cards. */
export default function Reviews() {
    return (
        <section id="reviews" className="scroll-mt-20 bg-paper py-14 sm:py-24 lg:py-28">
            <div className={`${wrap} grid gap-12 md:grid-cols-12 md:gap-10`}>
                <div className="md:col-span-5">
                    <p className="font-display text-[7rem] leading-[0.8] text-ink sm:text-[9rem] lg:text-[10rem]">4.2</p>
                    <p className="mt-6 max-w-xs text-xl leading-snug text-ink">
                        out of 5 on Google, across 3,407 reviews.
                    </p>
                    <p className="mt-4 max-w-xs leading-relaxed text-ink/60">
                        Rated 4.3 for dining and 4.5 for delivery on Zomato, across more than 9,000 ratings.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[15px] font-semibold">
                        <a href={directions} target="_blank" rel="noreferrer" className="py-1.5 text-chilli underline underline-offset-4">Google reviews ↗︎</a>
                        <a href={LINKS.zomato} target="_blank" rel="noreferrer" className="py-1.5 text-chilli underline underline-offset-4">Zomato reviews ↗︎</a>
                    </div>
                </div>

                <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
                    <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.6rem]">Most mentioned dishes</h2>
                    <p className="mt-4 leading-relaxed text-ink/65">
                        The dishes our guests name most often in their Google reviews, by number of mentions.
                    </p>


                    <ol className="mt-8 border-t border-ink/15">
                        {mentions.map(({ dish, count }) => (
                            <li key={dish} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3.5 sm:py-4">
                                <span className="text-[17px] font-medium text-ink sm:text-lg">{dish}</span>
                                <span className="shrink-0 tabular-nums text-ink/55">{count} mentions</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    )
}
