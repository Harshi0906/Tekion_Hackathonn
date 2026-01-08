import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login, UserRole } from './authSlice'

const LoginPage = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [role, setRole] = useState<UserRole>('sales')

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        // Mock login logic
        dispatch(login({
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            role,
        }))
        navigate('/dashboard')
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/20">
            <div className="w-full max-w-md space-y-8 rounded-lg border bg-card p-8 shadow-sm">
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-primary">AutoCRM</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Sign in to your account</p>
                </div>

                <form onSubmit={handleLogin} className="mt-8 space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Select Role (Mock)</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value as UserRole)}
                            className="flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        >
                            <option value="sales">Sales Advisor</option>
                            <option value="service">Service Manager</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    )
}

export default LoginPage
