import { Link } from 'react-router-dom'
import { tel, directions } from '../../constants/contact'

const item = 'flex items-center justify-center py-3.5 text-sm font-semibold'

/** Phone-only bar along the bottom: call, directions, book. */
export default function MobileActionBar() {
    return (
        <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] text-paper lg:hidden">
            <a href={tel} className={item}>Call</a>
            <a href={directions} target="_blank" rel="noreferrer" className={`${item} border-x border-white/10`}>Directions</a>
            <Link to="/#book" className={`${item} bg-saffron text-ink`}>Book a table</Link>
        </nav>
    )
}
