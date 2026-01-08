import { Routes, Route } from 'react-router-dom';
import RecommendationPage from './pages/RecommendationPage';
import WishlistPage from './pages/WishlistPage';
import MyVehiclesPage from './pages/MyVehiclesPage';
import PaymentPage from './pages/PaymentPage';
import CustomerLayout from './CustomerLayout';

const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<RecommendationPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
        <Route path="my-vehicles" element={<MyVehiclesPage />} />
        <Route path="payment/:carId" element={<PaymentPage />} />
      </Route>
    </Routes>
  );
};

export default CustomerRoutes;

