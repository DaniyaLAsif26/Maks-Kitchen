import { Outlet } from 'react-router-dom'
import UserNavbar from '../components/User/Navbar/UserNavbar'
import UserFooter from '../components/User/Footer/UserFooter'
import MobileActionBar from '../components/User/MobileActionBar'

export default function UserLayout() {
    return (
        <div className="flex min-h-dvh flex-col bg-ivory text-ink">
            <UserNavbar />
            <main className="flex-1 overflow-x-clip">
                <Outlet />
            </main>
            <UserFooter />
            <MobileActionBar />
        </div>
    )
}
