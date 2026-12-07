/** A handwritten note with a hand-drawn arrow, the way a waiter might scribble on a menu.
 *  `arrow` is where the arrow points: 'left' | 'right' | 'down' | 'none'.
 *  `arrowSize` swaps the arrow's default size classes, e.g. a shorter arrow on phones. */
const arrows = {
    left: { path: 'M78 14c-18-6-42-4-66 14', head: 'M20 16 10 29l16 2', box: 'h-8 w-20', view: '0 0 80 50' },
    right: { path: 'M4 14c18-6 42-4 66 14', head: 'M62 16l10 13-16 2', box: 'h-8 w-20', view: '0 0 80 50' },
    down: { path: 'M12 3c-7 24-2 48 24 70', head: 'M22 70l14 4 1-15', box: 'h-20 w-14', view: '0 0 50 80' },
}

export default function HandNote({ children, arrow = 'none', arrowSize, className = '', tone = 'text-saffron' }) {
    const a = arrows[arrow] && { ...arrows[arrow], box: arrowSize ?? arrows[arrow].box }
    const layout = arrow === 'down' ? 'flex-col items-start' : 'items-end gap-1'

    return (
        <span className={`inline-flex font-hand leading-tight ${layout} ${tone} ${className}`}>
            {a && arrow === 'left' && <Arrow a={a} />}
            <span className="-rotate-2">{children}</span>
            {a && arrow !== 'left' && <Arrow a={a} />}
        </span>
    )
}

function Arrow({ a }) {
    return (
        <svg aria-hidden="true" viewBox={a.view} className={`${a.box} shrink-0`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d={a.path} />
            <path d={a.head} />
        </svg>
    )
}
