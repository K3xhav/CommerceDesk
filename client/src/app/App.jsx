import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from '../components/layouts/AppShell';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import OrderDetailsPage from '../features/orders/pages/OrderDetailsPage';
import OrdersPage from '../features/orders/pages/OrdersPage';
import EditProductPage from '../features/products/pages/EditProductPage';
import CreateProductPage from '../features/products/pages/CreateProductPage';
import ProductsPage from '../features/products/pages/ProductsPage';
import UsersPage from '../features/users/pages/UsersPage';

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path='/' element={<DashboardPage />} />
        <Route path='/products' element={<ProductsPage />} />
        <Route path='/products/new' element={<CreateProductPage />} />
        <Route path='/products/:id/edit' element={<EditProductPage />} />
        <Route path='/orders' element={<OrdersPage />} />
        <Route path='/orders/:id' element={<OrderDetailsPage />} />
        <Route path='/users' element={<UsersPage />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </AppShell>
  );
}

export default App;
