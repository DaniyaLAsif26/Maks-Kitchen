import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'

import RootLayout from '../layouts/RootLayout.jsx'
import UserLayout from '../layouts/UserLayout.jsx'
import Home from '../components/Home/Home.jsx'

// Only the homepage for now - add menu, reservations and admin routes here as the site grows
export const router = createBrowserRouter(
    createRoutesFromElements(
        <Route element={<RootLayout />}>
            <Route path="/" element={<UserLayout />}>
                <Route index element={<Home />} />
            </Route>
        </Route>
    )
)
