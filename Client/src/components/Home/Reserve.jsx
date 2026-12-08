import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import { reservationSchema, todayIST } from '../../schemas/reservationSchema'
import { CONTACT, tel } from '../../constants/contact'
import { wrap } from '../../constants/layout'

const occasions = ['Birthday', 'Anniversary', 'Family get-together', 'Office lunch or dinner']

// 16px text stops iPhones zooming in on focus; min-h keeps date and time fields the same height as the rest
const field = 'block min-h-12 w-full scroll-mt-32 rounded-sm border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink outline-none [&::-webkit-date-and-time-value]:text-left transition placeholder:text-ink/35 focus:border-ink focus:ring-2 focus:ring-saffron/60 aria-[invalid=true]:border-chilli'

function Field({ label, error, children, className = '' }) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-1.5 block text-sm font-medium text-ink/70">{label}</span>
            {children}
            {error && <span role="alert" className="mt-1 block text-sm text-chilli">{error.message}</span>}
        </label>
    )
}

/** "Book a table" - a booking request with validation. Target of every /#book link. */
export default function Reserve() {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(reservationSchema),
        defaultValues: { name: '', phone: '', guests: 2, date: todayIST(), time: '20:00', occasion: '', note: '' },
    })

    // No backend yet: once the Server exists, POST `data` to /api/reservations here
    const onSubmit = async (data) => {
        await new Promise((r) => setTimeout(r, 600))
        toast.success(`Thank you, ${data.name.split(' ')[0]}. Your request has been received.`, {
            description: `Our team will call you on ${data.phone} to confirm your table for ${data.guests}.`,
        })
        reset()
    }

    const ariaInvalid = (name) => (errors[name] ? 'true' : 'false')

    return (
        <section id="book" className="scroll-mt-20 bg-chilli py-14 text-white sm:py-20 lg:py-24">
            <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
                <div className="lg:col-span-5">
                    <h2 className="font-display text-[2.75rem] leading-none sm:text-6xl">Book a table</h2>
                    <p className="mt-6 max-w-sm text-lg leading-relaxed text-white/85">
                        Send us a reservation request and our team will call you to confirm your booking.
                    </p>
                    <p className="mt-8 text-white/75 sm:mt-10">To reserve by phone</p>
                    <a href={tel} className="mt-1 inline-block font-display text-3xl text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-white sm:text-4xl">
                        {CONTACT.phone}
                    </a>
                    <p className="mt-2 text-sm text-white/65">Daily, 1 PM to midnight</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="-mx-4 bg-paper px-4 py-6 text-ink sm:mx-0 sm:p-8 lg:col-span-7">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Name" error={errors.name}>
                            <input type="text" autoComplete="name" aria-invalid={ariaInvalid('name')} className={field} {...register('name')} />
                        </Field>
                        <Field label="Mobile number" error={errors.phone}>
                            <input type="tel" autoComplete="tel" inputMode="tel" aria-invalid={ariaInvalid('phone')} className={field} {...register('phone')} />
                        </Field>
                        <Field label="Date" error={errors.date}>
                            <input type="date" min={todayIST()} aria-invalid={ariaInvalid('date')} className={field} {...register('date')} />
                        </Field>
                        <Field label="Time" error={errors.time}>
                            <input type="time" min="13:00" max="23:30" step="900" aria-invalid={ariaInvalid('time')} className={field} {...register('time')} />
                        </Field>
                        <Field label="Number of guests" error={errors.guests}>
                            <input type="number" min="1" max="30" aria-invalid={ariaInvalid('guests')} className={field} {...register('guests')} />
                        </Field>
                        <Field label="Occasion (optional)" error={errors.occasion}>
                            <select className={field} {...register('occasion')}>
                                <option value="">None</option>
                                {occasions.map((o) => <option key={o}>{o}</option>)}
                            </select>
                        </Field>
                        <Field label="Special requests (optional)" error={errors.note} className="sm:col-span-2">
                            <textarea rows="2" placeholder="Seating preference, high chair, dietary needs" aria-invalid={ariaInvalid('note')} className={`${field} resize-none`} {...register('note')} />
                        </Field>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full rounded-md bg-ink px-7 py-3.5 font-bold text-paper transition hover:bg-navy disabled:opacity-60 sm:w-auto sm:py-3"
                        >
                            {isSubmitting ? 'Sending…' : 'Send booking request'}
                        </button>
                        <p className="text-center text-sm text-ink/55 sm:text-left">All reservations are confirmed by phone.</p>
                    </div>
                </form>
            </div>
        </section>
    )
}
