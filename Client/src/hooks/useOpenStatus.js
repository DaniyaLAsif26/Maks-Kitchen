import { useEffect, useState } from 'react'
import { HOURS } from '../constants/contact'

// Current hour + minute in Hyderabad, whatever the visitor's own time zone is
function istHour() {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
    const get = (type) => Number(parts.find((p) => p.type === type)?.value ?? 0)
    return get('hour') + get('minute') / 60
}

const label = (h) => (h % 24 === 0 ? 'midnight' : h === 12 ? '12 PM' : h > 12 ? `${h - 12} PM` : `${h} AM`)

/** Live open / closed state from HOURS, refreshed every minute.
 *  `next` is the other half of the sentence: "closes at midnight" / "opens at 1 PM". */
export default function useOpenStatus() {
    const [now, setNow] = useState(istHour)

    useEffect(() => {
        const t = setInterval(() => setNow(istHour()), 60 * 1000)
        return () => clearInterval(t)
    }, [])

    const isOpen = now >= HOURS.open && now < HOURS.close
    const next = isOpen ? `closes at ${label(HOURS.close)}` : `opens at ${label(HOURS.open)}`
    return { isOpen, next, text: `${isOpen ? 'Open now' : 'Closed'}, ${next}` }
}
