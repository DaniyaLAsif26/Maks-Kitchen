import VegMark from '../../Common/VegMark'
import { formatPrice } from '../../../utils/price'

/** One menu line, set like a printed menu: veg mark, name, dotted leader, price. */
export default function MenuItem({ item, category }) {
    const { name, desc, price, veg, tag } = item
    return (
        <li className="py-3">
            <div className="flex items-baseline gap-2.5">
                <VegMark veg={veg} className="size-3 translate-y-px" />
                <span className="text-[15px] font-medium text-ink sm:text-base">
                    {name}
                    {tag && <span className="ml-2 font-hand text-[15px] font-normal text-chilli">{tag.toLowerCase()}</span>}
                </span>
                <span aria-hidden="true" className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-ink/30" />
                <span className="font-medium tabular-nums text-ink">{formatPrice(price)}</span>
            </div>
            {(desc || category) && (
                <p className="mt-0.5 pl-5.5 text-sm text-ink/50">
                    {desc}
                    {desc && category && ', '}
                    {category && <>from <span className="italic">{category}</span></>}
                </p>
            )}
        </li>
    )
}
