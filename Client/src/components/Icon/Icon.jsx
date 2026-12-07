import { stroke } from './iconStroke'

/** Stroke icons used across the site. Usage: <Icon name="phone" className="size-4" /> */
const icons = {
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    check: <path d="m5 12 5 5L20 7" />,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z" />,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20v-.5A5.5 5.5 0 0 1 8 14h2a5.5 5.5 0 0 1 5.5 5.5v.5" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5 5 0 0 1 3.5 5v1" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>,
    chat: <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5Z" />,
    bag: <><path d="M5 8h14l-1 13H6Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>,
    car: <><path d="M5 17h14M3 13l2-6a2 2 0 0 1 2-1.4h10A2 2 0 0 1 19 7l2 6v4a1 1 0 0 1-1 1h-1M3 13v4a1 1 0 0 0 1 1h1M3 13h18" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="16.5" cy="17.5" r="1.5" /></>,
    wifi: <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0M12 19.5h.01" />,
    baby: <><circle cx="12" cy="7" r="4" /><path d="M10.5 7h.01M13.5 7h.01M10.8 8.8a2 2 0 0 0 2.4 0M8 21v-4a4 4 0 0 1 8 0v4" /></>,
    sofa: <path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2ZM5 18v2M19 18v2" />,
    card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
    ramp: <><circle cx="10" cy="4" r="1.6" /><path d="M10 7v6h5l3 6M10 9.5H6M7 13.5a5 5 0 1 0 6.5 5.6" /></>,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
    flame: <path d="M12 22a7 7 0 0 0 7-7c0-4-3-6.5-4-10-1.5 2-2 3.5-2 5-1-1-1.5-2-1.5-4C8 8 5 11 5 15a7 7 0 0 0 7 7Zm0 0a3 3 0 0 0 3-3c0-2-1.5-3-2-4.5-.8 1-1.2 1.5-1.2 2.5-.6-.4-1-1-1.1-1.6C9.6 16.4 9 17.5 9 19a3 3 0 0 0 3 3Z" />,
    pot: <path d="M4 10h16M5 10v6a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4v-6M2 10h2M20 10h2M9 10V8a3 3 0 0 1 6 0v2M12 3v2" />,
    bowl: <path d="M3 11h18a9 9 0 0 1-18 0ZM8 20h8M9 7c0-1 1-1.5 1-2.5S9 3 9 3M13 7c0-1 1-1.5 1-2.5S13 3 13 3" />,
    soup: <path d="M3 12h18a9 9 0 0 1-18 0ZM7 21h10M15 12l5-9" />,
    fish: <><path d="M2 12s4-6 11-6c4 0 7 3 9 6-2 3-5 6-9 6-7 0-11-6-11-6Z" /><path d="M2 12 0 9M2 12l-2 3M17 11h.01" /></>,
    chopsticks: <path d="m4 22 14-20M9 22 20 3M3 15h18a9 9 0 0 1-.4 2.5" />,
    leaf: <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 15M5 21l7-7" />,
    bread: <path d="M5 11a3 3 0 0 1-1-5.8C5 3 8 2 12 2s7 1 8 3.2a3 3 0 0 1-1 5.8v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1Z" />,
    sparkle: <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7ZM19 15c.3 1.7 1.2 2.6 3 3-1.8.4-2.7 1.3-3 3-.3-1.7-1.2-2.6-3-3 1.8-.4 2.7-1.3 3-3Z" />,
    lantern: <path d="M12 2v2M9 4h6M8 7h8l1 2v8l-1 2H8l-1-2V9ZM7 9h10M7 17h10M10 21h4M12 11v4" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
    quote: <path d="M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6" />,
}

export default function Icon({ name, className = 'size-5' }) {
    return (
        <svg viewBox="0 0 24 24" {...stroke} className={className} aria-hidden="true">
            {icons[name]}
        </svg>
    )
}
