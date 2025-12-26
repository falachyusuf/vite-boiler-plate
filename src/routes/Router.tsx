import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';
import Layouts from '../layout/Layouts';

const Home = lazy(() => import('@/page/home'));

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layouts,
    errorElement: '',
    children: [
      { index: true, Component: Home },
      { path: '/know-me' }
    ],
  },
]);
