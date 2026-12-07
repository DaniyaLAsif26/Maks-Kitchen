/** The Indian veg / non-veg food mark: green square + dot for veg, red square + triangle for non-veg. */
export default function VegMark({ veg = false, className = 'size-3.5' }) {
    return (
        <span
            role="img"
            aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
            className={`inline-grid shrink-0 place-items-center rounded-[3px] border-[1.5px] bg-white ${veg ? 'border-emerald-600' : 'border-chilli'} ${className}`}
        >
            {veg
                ? <span className="size-[45%] rounded-full bg-emerald-600" />
                : <span className="size-0 border-x-[3px] border-b-[5px] border-x-transparent border-b-chilli" />}
        </span>
    )
}
