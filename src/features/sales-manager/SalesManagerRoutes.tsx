
import { Routes, Route } from 'react-router-dom';
import ManagerDashboard from './pages/ManagerDashboard';

const SalesManagerRoutes = () => {
    return (
        <Routes>
            <Route index element={<ManagerDashboard />} />
        </Routes>
    );
};

export default SalesManagerRoutes;
