import HeroSection from './HeroSection'
import Marquee from './Marquee'
import About from './About'
import Signatures from './Signatures'
import MenuExplorer from './Menu/MenuExplorer'
import Ambience from './Ambience'
import Amenities from './Amenities'
import Reviews from './Reviews'
import Reserve from './Reserve'
import Faq from './Faq'
import Visit from './Visit'

export default function Home() {
    return (
        <>
            <HeroSection />
            <Marquee />
            <About />
            <Signatures />
            <MenuExplorer />
            <Ambience />
            <Amenities />
            <Reviews />
            <Reserve />
            <Faq />
            <Visit />
        </>
    )
}
