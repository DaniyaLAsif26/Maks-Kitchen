import Icon from '../Icon/Icon'
import SectionHeading from '../Common/SectionHeading'
import { wrap } from '../../constants/layout'

// From the restaurant's Zomato "More info" listing
const amenities = [
    { icon: 'users', title: 'Family friendly', text: 'Big tables and booths for the whole family.' },
    { icon: 'baby', title: 'Kid friendly', text: 'Bring the little ones along.' },
    { icon: 'car', title: 'Free parking', text: 'Parking available at the building.' },
    { icon: 'bolt', title: 'Served quickly', text: 'Diners on Zomato call out the fast service.' },
    { icon: 'wifi', title: 'Wi-Fi', text: 'Work-friendly afternoons, too.' },
    { icon: 'ramp', title: 'Step-free entry', text: 'Easy access for elders and wheelchairs.' },
    { icon: 'bag', title: 'Delivery & takeaway', text: 'Order online or pick up on your way home.' },
    { icon: 'card', title: 'Cards & digital pay', text: 'Cash, cards and digital payments accepted.' },
]

/** "Plan your visit" - the practical things families check before they come. */
export default function Amenities() {
    return (
        <section className={`${wrap} py-20 sm:py-28`}>
            <SectionHeading
                center
                eyebrow="Good to know"
                icon="check"
                title="Everything for an easy evening out"
            />
            <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {amenities.map(({ icon, title, text }) => (
                    <li key={title} className="group rounded-3xl bg-white p-5 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 sm:p-6">
                        <span className="grid size-12 place-items-center rounded-2xl bg-sand text-brass-dark transition group-hover:bg-ink group-hover:text-brass-light">
                            <Icon name={icon} className="size-5.5" />
                        </span>
                        <h3 className="mt-5 font-display text-xl font-semibold text-ink sm:text-2xl">{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink/60">{text}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}
