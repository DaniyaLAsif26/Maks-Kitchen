import { useId } from 'react'

/** Mughal jaali (lattice), after the cream screens in the dining room. Used once, as the carved
 *  band above the footer. Fills its parent - give the parent `relative` and a height. */
export default function Jaali({ className = 'text-brass/30', size = 32 }) {
    const id = useId()
    const s = size
    const h = s / 2
    const q = s / 4
    return (
        <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`}>
            <defs>
                <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="currentColor" strokeWidth="1">
                        {/* Eight-pointed star: a square and a diamond over each other */}
                        <rect x={q} y={q} width={h} height={h} />
                        <path d={`M${h} ${q * 0.3}L${s - q * 0.3} ${h}L${h} ${s - q * 0.3}L${q * 0.3} ${h}Z`} />
                        <circle cx={h} cy={h} r={q * 0.55} />
                        {/* Corner quarter-circles join neighbouring tiles into one lattice */}
                        <circle cx="0" cy="0" r={q * 0.7} />
                        <circle cx={s} cy="0" r={q * 0.7} />
                        <circle cx="0" cy={s} r={q * 0.7} />
                        <circle cx={s} cy={s} r={q * 0.7} />
                    </g>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    )
}
