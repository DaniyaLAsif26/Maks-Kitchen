import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'

import Icon from '../Icon/Icon'
import { Eyebrow, Ornament, Jaali } from '../Common/SectionAccents'
import { reservationSchema, todayIST } from '../../schemas/reservationSchema'
import { CONTACT, tel } from '../../constants/contact'
import { IMAGES } from '../../constants/images'
import { wrap } from '../../constants/layout'

const occasions = ['Family dinner', 'Birthday', 'Anniversary', 'Business meal', 'Get-together']

const field = 'w-full scroll-mt-32 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/35 focus:border-brass focus:ring-4 focus:ring-brass/20 aria-[invalid=true]:border-chilli/60'

function Field({ label, error, icon, children, className = '' }) {
    return (
        <label className={`block ${className}`}>
            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink/55">
                {icon && <Icon name={icon} className="size-3.5" />}{label}
            </span>
            {children}
            {error && <span role="alert" className="mt-1 block text-xs font-medium text-chilli">{error.message}</span>}
        </label>
    )
}

/** "Reserve a table" - validated booking request. Target of every /#reserve link. */
export default function Reserve() {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(reservationSchema),
        defaultValues: { name: '', phone: '', guests: 2, date: todayIST(), time: '20:00', occasion: '', note: '' },
    })

    // No backend yet: once the Server exists, POST `data` to /api/reservations here
    const onSubmit = async (data) => {
        await new Promise((r) => setTimeout(r, 600))
        toast.success(`Thank you, ${data.name.split(' ')[0]}!`, {
            description: `Table for ${data.guests} requested. We'll call ${data.phone} to confirm.`,
        })
        reset()
    }

    const ariaInvalid = (name) => (errors[name] ? 'true' : 'false')

    return (
        <section id="reserve" className={`${wrap} scroll-mt-24 py-20 sm:py-28`}>
            <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink">
                <img src={IMAGES.biryaniLift} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-30" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/90 to-ink/60" />
                <Jaali className="-z-10 text-brass/[0.07]" size={56} />

                <div className="grid items-center gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-14 lg:py-16">
                    <div className="text-ivory">
                        <Eyebrow icon="calendar" dark>Reservations</Eyebrow>
                        <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">Reserve your table</h2>
                        <Ornament dark />
                        <p className="mt-5 max-w-md leading-relaxed text-ivory/65">
                            Booking for a birthday, an anniversary or a big family dinner? Send a request and our team
                            will call you back to confirm your booth.
                        </p>

                        <ul className="mt-8 space-y-4 text-sm">
                            <li className="flex items-center gap-3">
                                <span className="grid size-10 place-items-center rounded-full bg-brass/15 text-brass"><Icon name="clock" className="size-4.5" /></span>
                                <span><span className="block font-semibold">{CONTACT.hours}</span><span className="text-ivory/55">Lunch & dinner</span></span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="grid size-10 place-items-center rounded-full bg-brass/15 text-brass"><Icon name="users" className="size-4.5" /></span>
                                <span><span className="block font-semibold">Large groups welcome</span><span className="text-ivory/55">Booths and family tables</span></span>
                            </li>
                        </ul>

                        <a href={tel} className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ivory ring-1 ring-ivory/25 transition hover:ring-brass-light/70">
                            <Icon name="phone" className="size-4" />Prefer to call? {CONTACT.phone}
                        </a>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-3xl bg-ivory p-5 shadow-2xl shadow-black/40 sm:p-7">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Your name" icon="user" error={errors.name}>
                                <input type="text" autoComplete="name" placeholder="Full name" aria-invalid={ariaInvalid('name')} className={field} {...register('name')} />
                            </Field>
                            <Field label="Mobile" icon="phone" error={errors.phone}>
                                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="98xxxxxx10" aria-invalid={ariaInvalid('phone')} className={field} {...register('phone')} />
                            </Field>
                            <Field label="Date" icon="calendar" error={errors.date}>
                                <input type="date" min={todayIST()} aria-invalid={ariaInvalid('date')} className={field} {...register('date')} />
                            </Field>
                            <Field label="Time" icon="clock" error={errors.time}>
                                <input type="time" min="13:00" max="23:30" step="900" aria-invalid={ariaInvalid('time')} className={field} {...register('time')} />
                            </Field>
                            <Field label="Guests" icon="users" error={errors.guests}>
                                <input type="number" min="1" max="30" aria-invalid={ariaInvalid('guests')} className={field} {...register('guests')} />
                            </Field>
                            <Field label="Occasion" icon="sparkle" error={errors.occasion}>
                                <select className={field} {...register('occasion')}>
                                    <option value="">Just dinner</option>
                                    {occasions.map((o) => <option key={o}>{o}</option>)}
                                </select>
                            </Field>
                            <Field label="Anything we should know?" error={errors.note} className="sm:col-span-2">
                                <textarea rows="2" placeholder="Booth seating, high chair, a cake for the table…" aria-invalid={ariaInvalid('note')} className={`${field} resize-none`} {...register('note')} />
                            </Field>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3.5 text-sm font-semibold text-ivory shadow-lg shadow-ink/25 transition hover:bg-navy active:scale-[0.99] disabled:opacity-60"
                        >
                            {isSubmitting ? 'Sending…' : <>Request a table<Icon name="arrow" className="size-4" /></>}
                        </button>
                        <p className="mt-3 text-center text-xs text-ink/45">We confirm every booking with a quick call.</p>
                    </form>
                </div>
            </div>
        </section>
    )
}
