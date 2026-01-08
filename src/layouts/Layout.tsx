import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const Layout = () => {
    return (
        <div className="min-h-screen bg-muted/20">
            <Sidebar />
            <main className="pl-64">
                <div className="container mx-auto p-6 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default Layout
