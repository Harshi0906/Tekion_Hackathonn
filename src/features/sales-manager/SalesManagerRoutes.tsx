import { Routes, Route } from 'react-router-dom';
import SalesManagerLayout from './SalesManagerLayout';
import ManagerDashboard from './pages/ManagerDashboard';
import LeadsManagementPage from './pages/LeadsManagementPage';
import InventoryManagementPage from './pages/InventoryManagementPage';
import TeamPerformancePage from './pages/TeamPerformancePage';
import VoiceCRMPage from './pages/VoiceCRMPage';

const SalesManagerRoutes = () => {
    return (
        <Routes>
            <Route element={<SalesManagerLayout />}>
                <Route index element={<ManagerDashboard />} />
                <Route path="leads" element={<LeadsManagementPage />} />
                <Route path="inventory" element={<InventoryManagementPage />} />
                <Route path="team" element={<TeamPerformancePage />} />
                <Route path="voice-crm" element={<VoiceCRMPage />} />
            </Route>
        </Routes>
    );
};

export default SalesManagerRoutes;
