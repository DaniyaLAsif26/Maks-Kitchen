import { Link } from 'react-router-dom'

import HandNote from '../Common/HandNote'
import { IMAGES } from '../../constants/images'
import { formatPrice } from '../../utils/price'

// Lines the left column up with the centred page container while the photo runs to the edge
const alignLeft = 'px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14'

/** Phones and tablets get the photo first, then the words; laptops get them side by side. */
export default function HeroSection() {
    return (
        <section className="bg-ink text-paper">
            <div className="grid lg:min-h-[640px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
                <div className="relative aspect-[5/4] sm:aspect-[16/10] lg:order-last lg:aspect-auto">
                    <img
                        src={IMAGES.heroBiryani}
                        alt="Mutton dum biryani served in a handi"
                        className="absolute inset-0 size-full object-cover"
                        fetchPriority="high"
                    />
                    <HandNote arrow="down" className="absolute left-[8%] top-[6%] text-xl sm:left-[30%] sm:top-[8%] sm:text-3xl lg:left-[40%] lg:top-[11%]">
                        Zafrani mutton biryani,<br />{formatPrice(515)}
                    </HandNote>
                </div>

                <div className={`${alignLeft} flex flex-col justify-center pb-12 pt-9 sm:pb-16 sm:pt-12 lg:py-20`}>
                    <p className="text-sm font-medium text-brass-light">Mehdipatnam, Hyderabad</p>

                    <h1 className="mt-4 max-w-[13ch] font-display text-[clamp(2.4rem,11.5vw,4rem)] leading-[0.98] sm:mt-5 sm:max-w-none lg:text-6xl xl:text-[5.4rem]">
                        Biryani, kebabs and a table by the window.
                    </h1>

                    <p className="mt-5 max-w-md text-[17px] leading-relaxed text-paper/70 sm:mt-7 sm:text-lg">
                        Mak’s Kitchen is a family restaurant on the fourth floor, above KFC on the PVNR Expressway.
                        We cook Mughlai, North Indian and Chinese, every day from 1 PM till midnight.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-9">
                        <Link to="/#book" className="rounded-md bg-saffron px-7 py-3.5 font-bold text-ink transition hover:bg-yellow-400">
                            Book a table
                        </Link>
                        <Link to="/#menu" className="py-2 font-semibold underline decoration-saffron decoration-2 underline-offset-[6px] transition hover:text-saffron">
                            See the full menu
                        </Link>
                    </div>

                    <p className="mt-10 max-w-md border-t border-white/10 pt-5 text-sm leading-relaxed text-paper/55 sm:mt-14">
                        <strong className="font-semibold text-paper">4.2 on Google</strong> from 3,407 reviews, and{' '}
                        <strong className="font-semibold text-paper">4.5 on Zomato</strong> from over 9,000 delivery ratings.
                    </p>
                </div>
            </div>
        </section>
    )
}
