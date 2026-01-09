import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import CustomerRoutes from './features/customer-portal/CustomerRoutes'
import SalesManagerRoutes from './features/sales-manager/SalesManagerRoutes'
import Layout from './layouts/Layout'
import LoginPage from './features/auth/LoginPage'
import DashboardPage from './features/dashboard/DashboardPage'
import CustomerPage from './features/customer/CustomerPage'
import ProtectedRoute from './features/auth/ProtectedRoute'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage'
import Chatbot from './components/Chatbot'

function ChatbotWrapper() {
    const location = useLocation();
    // Don't show admin chatbot on customer portal pages
    const isCustomerPortal = location.pathname.startsWith('/customer-portal');

    if (isCustomerPortal) {
        return null;
    }

    return <Chatbot />;
}

function App() {
    return (
        <Router>
            <ChatbotWrapper />
            <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/welcome" element={<LandingPage />} />

                {/* Customer Portal Routes */}
                <Route
                    path="/customer-portal/*"
                    element={
                        <ProtectedRoute allowedRoles={['ROLE_CUSTOMER', 'ROLE_USER']}>
                            <CustomerRoutes />
                        </ProtectedRoute>
                    }
                />

                {/* Sales Manager Routes */}
                <Route
                    path="/sales-manager/*"
                    element={
                        <ProtectedRoute allowedRoles={['ROLE_SALES', 'ROLE_SALES_MANAGER']}>
                            <SalesManagerRoutes />
                        </ProtectedRoute>
                    }
                />

                <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    {/* <Route path="/" element={<Navigate to="/dashboard" replace />} /> Remove this redirect */}
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/customers/:id" element={<CustomerPage />} />
                </Route>
            </Routes>
        </Router>
    )
}

export default App
