import { Link } from 'react-router-dom'

import HandNote from '../Common/HandNote'
import JaaliBand from '../Common/JaaliBand'
import { IMAGES } from '../../constants/images'

// Lines the left column up with the centred page container while the photo runs to the edge
const alignLeft = 'px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14'

/** Fills the first screen. Phones and tablets get the photo on top (it takes whatever height the
 *  words leave over), laptops get the words and the photo side by side. */
export default function HeroSection() {
    return (
        <section className="flex min-h-hero flex-col bg-ink text-paper">
            <div className="flex flex-1 flex-col lg:grid lg:grid-cols-2">
                <div className="relative min-h-44 flex-1 sm:min-h-64 lg:order-last lg:min-h-0">
                    <img
                        src={IMAGES.heroBiryani}
                        alt="Mutton dum biryani served in a handi"
                        className="absolute inset-0 size-full object-cover"
                        fetchPriority="high"
                    />
                    <HandNote
                        arrow="down"
                        arrowSize="h-12 w-9 sm:h-20 sm:w-14"
                        className="absolute left-[24%] top-[7%] text-xl sm:left-[30%] sm:top-[8%] sm:text-3xl lg:top-[11%] xl:left-[40%]"
                    >
                        Zafrani mutton biryani
                    </HandNote>
                </div>

                <div className={`${alignLeft} flex shrink-0 flex-col justify-center pb-8 pt-6 sm:pb-10 sm:pt-10 lg:py-8`}>
                    <p className="text-sm font-medium text-brass-light">Multi-cuisine restaurant, Mehdipatnam</p>

                    <h1 className="mt-3 font-display text-[clamp(2.2rem,10vw,4rem)] leading-[1.02] sm:mt-4 lg:text-6xl">
                        Good flavours, fine dining.
                    </h1>

                    <p className="mt-4 max-w-md text-base leading-relaxed text-paper/70 sm:mt-6 sm:text-lg">
                        A Hyderabad favourite for Mughlai, North Indian and Chinese cuisine, and the home of our
                        signature Zafrani mutton biryani.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-8">
                        <Link to="/#book" className="rounded-md bg-saffron px-7 py-3.5 font-bold text-ink transition hover:bg-yellow-400">
                            Book a table
                        </Link>
                        <Link to="/#menu" className="py-2 font-semibold underline decoration-saffron decoration-2 underline-offset-[6px] transition hover:text-saffron">
                            See the full menu
                        </Link>
                    </div>

                    {/* Left off phones so the whole hero fits on one screen; the Reviews section has the numbers */}
                    <p className="mt-10 hidden max-w-md border-t border-white/10 pt-5 text-sm leading-relaxed text-paper/55 sm:block lg:mt-8">
                        Rated <strong className="font-semibold text-paper">4.2 on Google</strong> across 3,407 reviews and{' '}
                        <strong className="font-semibold text-paper">4.5 on Zomato</strong> across more than 9,000 delivery ratings.
                    </p>
                </div>
            </div>

            {/* The same carved band closes the footer, so the page opens and ends on it */}
            <JaaliBand className="border-t-white/10 border-b-transparent bg-ink-soft" />
        </section>
    )
}
