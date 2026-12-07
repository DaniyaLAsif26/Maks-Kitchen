import { z } from 'zod'
import { HOURS } from '../constants/contact'

// Today in Hyderabad as YYYY-MM-DD, so the date check matches the restaurant's calendar
export const todayIST = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())

const toMinutes = (t) => {
    const [h, m] = t.split(':').map(Number)
    return h * 60 + m
}

export const reservationSchema = z.object({
    name: z.string().trim().min(2, 'Please enter your name'),
    phone: z
        .string()
        .trim()
        .transform((v) => v.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))
        .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit mobile number')),
    guests: z.coerce.number({ error: 'How many guests?' }).int().min(1, 'At least 1 guest').max(30, 'For 30+ guests, please call us'),
    date: z.string().min(1, 'Pick a date').refine((d) => d >= todayIST(), 'Pick today or a later date'),
    // Requests up to 30 minutes before closing
    time: z
        .string()
        .min(1, 'Pick a time')
        .refine((t) => toMinutes(t) >= HOURS.open * 60 && toMinutes(t) <= HOURS.close * 60 - 30, 'Pick a time between 1:00 PM and 11:30 PM'),
    occasion: z.string().optional(),
    note: z.string().trim().max(300, 'Keep it under 300 characters').optional(),
})
