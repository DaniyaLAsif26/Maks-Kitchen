import { stroke } from './iconStroke'

/** The few stroke icons the site still uses. Usage: <Icon name="menu" className="size-4" /> */
const icons = {
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
}

export default function Icon({ name, className = 'size-5' }) {
    return (
        <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
            {icons[name]}
        </svg>
    )
}
