import { Routes, Route } from 'react-router-dom';
import SalesManagerLayout from './SalesManagerLayout';
import ManagerDashboard from './pages/ManagerDashboard';
import LeadsManagementPage from './pages/LeadsManagementPage';
import InventoryManagementPage from './pages/InventoryManagementPage';
import TeamPerformancePage from './pages/TeamPerformancePage';
import VoiceCRMPage from './pages/VoiceCRMPage';
import InventoryListPage from './pages/InventoryListPage';
import DealsListPage from './pages/DealsListPage';
import SalesVehicleDetailsPage from './pages/SalesVehicleDetailsPage';
import ManageDealershipsPage from './pages/ManageDealershipsPage';

const SalesManagerRoutes = () => {
    return (
        <Routes>
            <Route element={<SalesManagerLayout />}>
                <Route index element={<ManagerDashboard />} />
                <Route path="leads" element={<LeadsManagementPage />} />
                <Route path="inventory" element={<InventoryManagementPage />} />
                <Route path="dealerships" element={<ManageDealershipsPage />} />
                <Route path="team" element={<TeamPerformancePage />} />
                <Route path="voice-crm" element={<VoiceCRMPage />} />
                <Route path="voice-crm/inventory" element={<InventoryListPage />} />
                <Route path="voice-crm/deals" element={<DealsListPage />} />
                <Route path="vehicle/:id" element={<SalesVehicleDetailsPage />} />
            </Route>
        </Routes>
    );
};

export default SalesManagerRoutes;
