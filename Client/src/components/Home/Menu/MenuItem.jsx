import VegMark from '../../Common/VegMark'
import { formatPrice } from '../../../utils/price'

/** One menu line: veg mark, name, dotted leader, price - with an optional note and tag. */
export default function MenuItem({ item, category }) {
    const { name, desc, price, veg, tag } = item
    return (
        <li className="group py-3.5">
            <div className="flex items-baseline gap-3">
                <VegMark veg={veg} className="size-3.5 translate-y-0.5" />
                <span className="font-display text-xl font-semibold leading-tight text-ink transition group-hover:text-brass-dark">{name}</span>
                {tag && (
                    <span className="hidden shrink-0 rounded-full bg-chilli/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chilli sm:inline">{tag}</span>
                )}
                <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" />
                <span className="shrink-0 font-semibold tabular-nums text-ink">{formatPrice(price)}</span>
            </div>
            {(desc || category) && (
                <p className="mt-0.5 pl-6.5 text-sm text-ink/55">
                    {desc}
                    {desc && category && ' · '}
                    {category && <span className="text-brass-dark">{category}</span>}
                </p>
            )}
            {tag && <span className="ml-6.5 mt-1 inline-block rounded-full bg-chilli/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chilli sm:hidden">{tag}</span>}
        </li>
    )
}
