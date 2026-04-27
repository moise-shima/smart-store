import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import AddProduct from './pages/AddProduct';
import UpdateProduct from './pages/UpdateProduct';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'add', Component: AddProduct },
      { path: 'update', Component: UpdateProduct },
    ],
  },
]);
