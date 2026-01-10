import { Routes, Route } from 'react-router-dom';
import CustomerHomePage from './pages/CustomerHomePage';
import WishlistPage from './pages/WishlistPage';
import MyVehiclesPage from './pages/MyVehiclesPage';
import PaymentPage from './pages/PaymentPage';
import ScheduleVisitPage from './pages/ScheduleVisitPage';
import CarDetailsPage from './pages/CarDetailsPage';
import DealershipsPage from './pages/DealershipsPage';
import CustomerLayout from './CustomerLayout';
import ProfilePage from './pages/ProfilePage';

const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<CustomerHomePage />} />
        <Route path="cars" element={<CustomerHomePage />} /> {/* Reusing home for now, can perform filter logic later */}
        <Route path="vehicle/:carId" element={<CarDetailsPage />} />
        <Route path="dealerships" element={<DealershipsPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="my-vehicles" element={<MyVehiclesPage />} />
        <Route path="schedule-visit" element={<ScheduleVisitPage />} />
        <Route path="payment/:carId" element={<PaymentPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
};

export default CustomerRoutes;
