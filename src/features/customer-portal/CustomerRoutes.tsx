import { Routes, Route } from 'react-router-dom';
import CustomerHomePage from './pages/CustomerHomePage';
import WishlistPage from './pages/WishlistPage';
import MyVehiclesPage from './pages/MyVehiclesPage';
import PaymentPage from './pages/PaymentPage';
import CustomerLayout from './CustomerLayout';

const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<CustomerHomePage />} />
        <Route path="cars" element={<CustomerHomePage />} /> {/* Reusing home for now, can perform filter logic later */}
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="my-vehicles" element={<MyVehiclesPage />} />
        <Route path="payment/:carId" element={<PaymentPage />} />
      </Route>
    </Routes>
  );
};

export default CustomerRoutes;

