import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

interface ProtectedRouteProps {
    children?: React.ReactNode
    allowedRoles?: string[]
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
    const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (allowedRoles && user) {
        const hasRole = allowedRoles.some(role => user.roles?.includes(role));
        if (!hasRole) {
            // Redirect to root if they don't have the required role
            return <Navigate to="/" replace />
        }
    }

    return children ? <>{children}</> : <Outlet />
}

export default ProtectedRoute
