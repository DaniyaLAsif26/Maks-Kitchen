import HeroSection from './HeroSection'
import Signatures from './Signatures'
import MenuExplorer from './Menu/MenuExplorer'
import Ambience from './Ambience'
import Reviews from './Reviews'
import Reserve from './Reserve'
import Visit from './Visit'

export default function Home() {
    return (
        <>
            <HeroSection />
            <Signatures />
            <MenuExplorer />
            <Ambience />
            <Reviews />
            <Reserve />
            <Visit />
        </>
    )
}
