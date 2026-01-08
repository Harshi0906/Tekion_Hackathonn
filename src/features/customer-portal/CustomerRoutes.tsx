import { Routes, Route } from 'react-router-dom';
import RecommendationPage from './pages/RecommendationPage';
import WishlistPage from './pages/WishlistPage';
import CustomerLayout from './CustomerLayout';

const CustomerRoutes = () => {
  return (
    <Routes>
      <Route element={<CustomerLayout />}>
        <Route index element={<RecommendationPage />} />
        <Route path="wishlist" element={<WishlistPage />} />
      </Route>
    </Routes>
  );
};

export default CustomerRoutes;
