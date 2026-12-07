import { MARQUEE } from '../../constants/signatures'

/** Navy strip of dish names scrolling under the hero. The list is rendered twice so the loop is seamless. */
export default function Marquee() {
    return (
        <div className="relative overflow-hidden border-y border-brass/25 bg-navy py-4 text-brass-light">
            <div className="flex w-max animate-marquee motion-reduce:animate-none hover:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                    <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                        {MARQUEE.map((dish) => (
                            <li key={dish} className="flex items-center whitespace-nowrap font-display text-xl italic sm:text-2xl">
                                <span className="px-6">{dish}</span>
                                <span aria-hidden="true" className="size-1.5 rotate-45 bg-brass" />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-navy to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-navy to-transparent" />
        </div>
    )
}
