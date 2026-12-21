import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import Catalog from '../pages/guest/Catalog';
import Login from '../pages/guest/Login';
import Register from '../pages/guest/Register';
import Cart from '../pages/client/Cart';
import Orders from '../pages/client/Orders';
import CourierOrders from '../pages/courier/CourierOrders';
import AdminDashboard from '../pages/admin/Dashboard';
import AdminProducts from '../pages/admin/Products';
import AdminOrders from '../pages/admin/Orders';
import NotFound from '../pages/system/NotFound';
import Forbidden from '../pages/system/Forbidden';

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Catalog /> },
      { path: '/catalog', element: <Catalog /> },
      { path: '/login', element: <Login /> },
      { path: '/register', element: <Register /> },
      { path: '/cart', element: <ProtectedRoute roles={['client']}><Cart /></ProtectedRoute> },
      { path: '/orders', element: <ProtectedRoute roles={['client']}><Orders /></ProtectedRoute> },
      { path: '/courier', element: <ProtectedRoute roles={['courier']}><CourierOrders /></ProtectedRoute> },
      { path: '/admin', element: <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute> },
      { path: '/admin/products', element: <ProtectedRoute roles={['admin']}><AdminProducts /></ProtectedRoute> },
      { path: '/admin/orders', element: <ProtectedRoute roles={['admin']}><AdminOrders /></ProtectedRoute> },
      { path: '/forbidden', element: <Forbidden /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);