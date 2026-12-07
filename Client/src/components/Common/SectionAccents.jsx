import { useId } from 'react'
import Icon from '../Icon/Icon'

// Small brass label above a section title - the icon tells sections apart at a glance
export function Eyebrow({ icon, children, dark = false }) {
    return (
        <p className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${dark ? 'text-brass-light' : 'text-brass-dark'}`}>
            {icon && <Icon name={icon} className="size-4" />}
            {children}
        </p>
    )
}

// Brass divider with a centre diamond, echoing the lattice screens in the dining room
export function Ornament({ center = false, dark = false, className = '' }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 120 12" className={`mt-4 h-3 w-28 ${dark ? 'text-brass' : 'text-brass-dark'} ${center ? 'mx-auto' : ''} ${className}`} fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M0 6h46M74 6h46" />
            <path d="m60 1 5 5-5 5-5-5Z" fill="currentColor" />
            <path d="m50 3 3 3-3 3-3-3ZM70 3l3 3-3 3-3-3Z" />
        </svg>
    )
}

/** Mughal jaali (lattice) pattern, the cream screens of the restaurant turned into a texture.
 *  Fills its parent - give the parent `relative` and set the colour with text-*. */
export function Jaali({ className = 'text-brass/10', size = 56 }) {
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

// Mughal arch outline used to frame photos
export const archClip = 'rounded-t-[999px]'

// Soft cream band for full-width sections - alternate with the plain ivory ones
export const tint = 'border-y border-brass/15 bg-sand/60'
