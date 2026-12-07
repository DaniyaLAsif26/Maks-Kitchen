import Jaali from './Jaali'

/** A thin carved strip of jaali, used as trim where the dark rooms of the page begin and end. */
export default function JaaliBand({ className = 'bg-ink-soft border-white/10', tone = 'text-brass/35' }) {
    return (
        <div aria-hidden="true" className={`relative h-7 shrink-0 border-y ${className}`}>
            <Jaali className={tone} size={28} />
        </div>
    )
}
