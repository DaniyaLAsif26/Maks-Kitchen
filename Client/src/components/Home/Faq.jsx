import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { tint } from '../Common/SectionAccents'
import { CONTACT, tel } from '../../constants/contact'
import { wrap } from '../../constants/layout'

// Answers come from the restaurant's Zomato and Google listings - confirm with them before launch
const faqs = [
    { q: 'What are your opening hours?', a: `We're open every day from 1:00 PM to 12:00 midnight, for lunch and dinner.` },
    { q: 'Where exactly are you?', a: `We're on the 4th floor of 10-3-76, above KFC, opposite Pillar No. 3 of the PVNR Expressway in Mehdipatnam. Tap “Get directions” below for the map.` },
    { q: 'Is parking available?', a: 'Yes, free parking is available at the building.' },
    { q: 'Do you have vegetarian dishes?', a: 'Plenty. Paneer Ka Khazana, Indian and Chinese veg delicacies, Veg Maks Special Rice, noodles, breads and desserts. Use the “Veg only” filter on the menu above.' },
    { q: 'Do you deliver?', a: 'Yes. You can order for home delivery on Zomato, or call us for takeaway.' },
    { q: 'How much does a meal cost?', a: `About ${CONTACT.costForTwo} (approx.), exclusive of taxes. We accept cash, cards and digital payments.` },
]

/** "Frequently asked questions" - accordion built on <details>, no JS needed. */
export default function Faq() {
    return (
        <section id="faqs" className={`${tint} scroll-mt-24 py-20 sm:py-28`}>
            <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.5fr]`}>
                <div>
                    <SectionHeading
                        eyebrow="FAQs"
                        icon="chat"
                        title="Before you visit"
                        text="Can’t find what you’re looking for? Give us a call and our team will help."
                    />
                    <a href={tel} className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-navy">
                        <Icon name="phone" className="size-4" />{CONTACT.phone}
                    </a>
                </div>

                <div className="space-y-3">
                    {faqs.map(({ q, a }) => (
                        <details key={q} className="group rounded-2xl bg-ivory p-5 ring-1 ring-ink/5 transition open:shadow-lg open:shadow-ink/5 open:ring-brass/40 sm:p-6">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-ink [&::-webkit-details-marker]:hidden">
                                {q}
                                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-brass-dark transition group-open:rotate-180 group-open:bg-ink group-open:text-brass-light">
                                    <Icon name="chevron" className="size-4" />
                                </span>
                            </summary>
                            <p className="mt-3 pr-12 text-sm leading-relaxed text-ink/65">{a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}
