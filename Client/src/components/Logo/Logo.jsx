/** Wordmark modelled on the restaurant's sign: saffron script name over a chilli-red ribbon.
 *  Swap for their logo file (src/assets) once they share it. `size` is 'sm' | 'md' | 'lg'. */
const sizes = {
    sm: { name: 'text-2xl', ribbon: 'text-[7px] px-1.5 py-px tracking-[0.18em]' },
    md: { name: 'text-3xl', ribbon: 'text-[8px] px-2 py-0.5 tracking-[0.2em]' },
    lg: { name: 'text-5xl', ribbon: 'text-[10px] px-2.5 py-0.5 tracking-[0.22em]' },
}

export default function Logo({ size = 'md', className = '' }) {
    const s = sizes[size]
    return (
        <span className={`inline-flex flex-col items-center leading-none ${className}`}>
            <span className={`font-script text-saffron drop-shadow-[0_1px_0_rgba(0,0,0,0.35)] ${s.name}`}>Mak’s Kitchen</span>
            <span className={`-mt-0.5 rounded-sm bg-chilli font-bold uppercase text-white ${s.ribbon}`}>Multi-cuisine restaurant</span>
        </span>
    )
}
