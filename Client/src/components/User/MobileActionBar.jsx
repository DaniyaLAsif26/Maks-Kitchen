import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon'
import { tel, directions } from '../../constants/contact'

const item = 'flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-semibold'

/** Phone-only bar pinned to the bottom: the three things people want from a restaurant site on mobile. */
export default function MobileActionBar() {
    return (
        <nav aria-label="Quick actions" className="fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-2xl border border-brass/25 bg-ink/95 text-ivory shadow-2xl shadow-black/40 backdrop-blur lg:hidden">
            <a href={tel} className={`${item} transition active:bg-white/5`}>
                <Icon name="phone" className="size-5 text-brass" />Call
            </a>
            <a href={directions} target="_blank" rel="noreferrer" className={`${item} border-x border-white/10 transition active:bg-white/5`}>
                <Icon name="pin" className="size-5 text-brass" />Directions
            </a>
            <Link to="/#reserve" className={`${item} bg-brass text-ink`}>
                <Icon name="calendar" className="size-5" />Reserve
            </Link>
        </nav>
    )
}
