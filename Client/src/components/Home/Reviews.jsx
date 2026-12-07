import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { tint } from '../Common/SectionAccents'
import { RATINGS, LINKS } from '../../constants/contact'
import { wrap } from '../../constants/layout'

// Dishes named most often in Google reviews (Dec 2026) - the bar shows each against the top one
const mentions = [
    { dish: 'Thread Chicken', count: 92 },
    { dish: 'Apricot Delight', count: 38 },
    { dish: 'Apollo Fish', count: 23 },
    { dish: 'Zafrani Mutton Biryani', count: 22 },
]

// What reviewers talk about, from the Google review summary
const themes = [
    { icon: 'pot', title: 'Authentic biryani', text: 'The Zafrani Mutton Biryani is the dish reviewers praise most.' },
    { icon: 'users', title: 'Friendly, attentive staff', text: 'Diners single out the team for looking after them well.' },
    { icon: 'lantern', title: 'Pleasant ambience', text: 'A comfortable, good-looking room for family meals.' },
]

// Five stars filled to the score, including part-stars (4.2 fills a fifth of the last one)
function Stars({ score }) {
    return (
        <span className="flex gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => {
                const fill = Math.min(Math.max(Number(score) - i, 0), 1)
                return (
                    <span key={i} className="relative size-4">
                        <Icon name="star" className="absolute inset-0 size-4 text-ink/20" />
                        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                            <Icon name="star" className="size-4 fill-saffron text-saffron" />
                        </span>
                    </span>
                )
            })}
        </span>
    )
}

/** "Loved by Hyderabad" - real public ratings and what reviewers mention, rather than made-up quotes. */
export default function Reviews() {
    const top = mentions[0].count

    return (
        <section id="reviews" className={`${tint} scroll-mt-24 py-20 sm:py-28`}>
            <div className={wrap}>
                <SectionHeading
                    center
                    eyebrow="Reviews"
                    icon="star"
                    title="Loved by thousands of diners"
                    text="Over 12,000 ratings across Google and Zomato."
                />

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                    {RATINGS.map(({ source, score, count }) => (
                        <div key={source} className="flex items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/5">
                            <span className="font-display text-6xl font-semibold leading-none text-ink">{score}</span>
                            <span>
                                <Stars score={score} />
                                <span className="mt-1.5 block font-semibold text-ink">{source}</span>
                                <span className="text-sm text-ink/55">{count}</span>
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
                    <div className="rounded-3xl bg-ink p-6 text-ivory sm:p-8">
                        <h3 className="font-display text-2xl font-semibold sm:text-3xl">What diners mention most</h3>
                        <p className="mt-1 text-sm text-ivory/55">Number of Google reviews that name each dish</p>
                        <ul className="mt-7 space-y-5">
                            {mentions.map(({ dish, count }) => (
                                <li key={dish}>
                                    <div className="flex items-baseline justify-between gap-4 text-sm">
                                        <span className="font-medium">{dish}</span>
                                        <span className="font-semibold tabular-nums text-brass-light">{count}</span>
                                    </div>
                                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                                        <div className="h-full rounded-full bg-linear-to-r from-brass to-saffron" style={{ width: `${(count / top) * 100}%` }} />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="grid gap-4">
                        {themes.map(({ icon, title, text }) => (
                            <div key={title} className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-ink/5">
                                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sand text-brass-dark">
                                    <Icon name={icon} className="size-5" />
                                </span>
                                <span>
                                    <span className="block font-display text-xl font-semibold text-ink">{title}</span>
                                    <span className="mt-0.5 block text-sm text-ink/60">{text}</span>
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <a href={LINKS.zomato} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-ink/10 transition hover:ring-brass">
                        Read reviews on Zomato<Icon name="external" className="size-4" />
                    </a>
                </div>
            </div>
        </section>
    )
}
