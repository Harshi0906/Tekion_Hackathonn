import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layouts/Layout'
import LoginPage from './features/auth/LoginPage'
import DashboardPage from './features/dashboard/DashboardPage'
import LeadsPage from './features/leads/LeadsPage'
import CustomerPage from './features/customer/CustomerPage'
import SalesPipelinePage from './features/sales/SalesPipelinePage'
import ServicePage from './features/service/ServicePage'
import SettingsPage from './features/settings/SettingsPage'
import ProtectedRoute from './features/auth/ProtectedRoute'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />

                <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/leads" element={<LeadsPage />} />
                    <Route path="/customers/:id" element={<CustomerPage />} />
                    <Route path="/sales" element={<SalesPipelinePage />} />
                    <Route path="/service" element={<ServicePage />} />
                    <Route path="/settings" element={<SettingsPage />} />
                </Route>
            </Routes>
        </Router>
    )
}

export default App
