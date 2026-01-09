import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div className="min-h-screen bg-muted/20">
            <main className="">
                <div className="container mx-auto p-6 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default Layout
