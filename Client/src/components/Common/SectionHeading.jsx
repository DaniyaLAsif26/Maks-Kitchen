import { Eyebrow, Ornament } from './SectionAccents'

/** Eyebrow, serif title, brass ornament and optional intro - the heading used by every home section. */
export default function SectionHeading({ eyebrow, icon, title, text, action, center = false, dark = false }) {
    return (
        <div className={`flex flex-col gap-5 ${center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
            <div className="max-w-2xl">
                <Eyebrow icon={icon} dark={dark}>{eyebrow}</Eyebrow>
                <h2 className={`mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl ${dark ? 'text-ivory' : 'text-ink'}`}>{title}</h2>
                <Ornament center={center} dark={dark} />
                {text && <p className={`mt-4 leading-relaxed ${dark ? 'text-ivory/65' : 'text-ink/65'}`}>{text}</p>}
            </div>
            {action}
        </div>
    )
}
