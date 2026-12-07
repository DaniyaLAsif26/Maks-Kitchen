import { Link } from 'react-router-dom'

import Icon from '../Icon/Icon'
import { Eyebrow, Jaali } from '../Common/SectionAccents'
import useOpenStatus from '../../hooks/useOpenStatus'
import { IMAGES } from '../../constants/images'
import { RATINGS } from '../../constants/contact'
import { formatPrice } from '../../utils/price'
import { wrap } from '../../constants/layout'

function HeroBackdrop() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 top-10 size-[520px] rounded-full bg-brass/10 blur-3xl" />
            <div className="absolute -right-40 -top-20 size-[620px] rounded-full bg-navy/60 blur-3xl" />
            <div className="absolute -bottom-40 left-1/3 size-[460px] rounded-full bg-chilli/10 blur-3xl" />
            <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_45%,black_20%,transparent_75%)]">
                <Jaali className="text-brass/[0.09]" size={60} />
            </div>
        </div>
    )
}

function Steam() {
    return (
        <svg aria-hidden="true" viewBox="0 0 120 60" className="absolute left-1/2 top-[6%] z-10 h-[14%] w-[30%] -translate-x-1/2 text-ivory/50">
            {[20, 55, 90].map((x, i) => (
                <path
                    key={x}
                    d={`M${x} 58c-8-10 8-16 0-28s8-18 0-28`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="animate-steam motion-reduce:hidden"
                    style={{ animationDelay: `${i * 0.9}s`, transformBox: 'fill-box', transformOrigin: 'bottom' }}
                />
            ))}
        </svg>
    )
}

function FloatingChip({ className, delay, children }) {
    return (
        <div className={`absolute z-20 animate-float motion-reduce:animate-none ${className}`} style={delay ? { animationDelay: delay } : undefined}>
            <div className="flex items-center gap-3 rounded-2xl border border-brass/25 bg-ink/85 p-2.5 pr-4 shadow-2xl shadow-black/50 backdrop-blur">
                {children}
            </div>
        </div>
    )
}

function HeroPlate() {
    const { isOpen, text } = useOpenStatus()

    return (
        <div className="relative mx-auto aspect-square w-full max-w-[540px]">
            {/* Rotating brass rings around the plate */}
            <div aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-brass/30 motion-reduce:animate-none">
                <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brass" />
                <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rotate-45 bg-brass/60" />
            </div>
            <div aria-hidden="true" className="absolute inset-[5%] animate-spin-slower rounded-full border border-brass/15 motion-reduce:animate-none">
                <span className="absolute right-[14.6%] top-[14.6%] size-2 rounded-full bg-saffron shadow-[0_0_12px] shadow-saffron" />
            </div>

            {/* The plate */}
            <div className="absolute inset-[10%] rounded-full bg-linear-to-br from-brass-light via-brass to-brass-dark p-[2.5%] shadow-[0_30px_80px_-20px] shadow-black">
                <div className="size-full overflow-hidden rounded-full ring-4 ring-ink/40">
                    <img
                        src={IMAGES.heroBiryani}
                        alt="Mutton dum biryani served in a handi"
                        className="size-full scale-110 object-cover"
                        fetchPriority="high"
                    />
                </div>
            </div>
            <Steam />

            <FloatingChip className="-left-2 top-[16%] sm:-left-8">
                <span className="grid size-11 place-items-center rounded-xl bg-saffron/15 text-saffron">
                    <Icon name="sparkle" className="size-5" />
                </span>
                <span className="text-xs leading-tight">
                    <span className="block font-display text-base font-semibold text-ivory">Zafrani Mutton Biryani</span>
                    <span className="text-ivory/55">Diners’ favourite · {formatPrice(515)}</span>
                </span>
            </FloatingChip>

            <FloatingChip className="-right-1 bottom-[12%] sm:-right-6" delay="-3s">
                <span className={`grid size-11 place-items-center rounded-xl ${isOpen ? 'bg-emerald-400/15 text-emerald-300' : 'bg-chilli/20 text-red-300'}`}>
                    <Icon name="clock" className="size-5" />
                </span>
                <span className="text-xs leading-tight">
                    <span className="block font-semibold text-ivory">{text}</span>
                    <span className="text-ivory/55">Every day, 1 PM – 12 AM</span>
                </span>
            </FloatingChip>
        </div>
    )
}

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-ink text-ivory">
            <HeroBackdrop />

            <div className={`${wrap} relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28 lg:pt-24`}>
                <div>
                    <Eyebrow icon="lantern" dark>Mehdipatnam · Hyderabad</Eyebrow>

                    <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                        Combining good flavours
                        <span className="mt-2 block bg-linear-to-r from-brass-light via-saffron to-brass bg-clip-text italic text-transparent">
                            &amp; fine dining.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/65 sm:text-lg">
                        Hyderabadi biryani, Mughlai curries, tandoori kebabs and Indo-Chinese favourites, served
                        four floors above the PVNR Expressway among navy velvet booths, brass lanterns and city lights.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <Link to="/#reserve" className="inline-flex items-center gap-2 rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-ink shadow-xl shadow-brass/20 transition hover:bg-brass-light">
                            <Icon name="calendar" className="size-4" />Reserve a table
                        </Link>
                        <Link to="/#menu" className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-ivory ring-1 ring-ivory/25 transition hover:ring-brass-light/70">
                            Explore the menu
                            <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
                        </Link>
                    </div>

                    <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur-sm">
                        {RATINGS.map(({ source, score, count }) => (
                            <div key={source} className="px-4 text-center first:pl-3 last:pr-3">
                                <dt className="sr-only">{source} rating</dt>
                                <dd className="flex items-center justify-center gap-1 font-display text-3xl font-semibold text-ivory">
                                    {score}<Icon name="star" className="size-4 fill-saffron text-saffron" />
                                </dd>
                                <dd className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-brass-light">{source}</dd>
                                <dd className="text-[11px] text-ivory/45">{count}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <HeroPlate />
            </div>
        </section>
    )
}
