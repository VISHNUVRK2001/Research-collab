import React from 'react';
import { useRoutes, Navigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';

import CommonRoutes from './CommonRoutes';
import SharedRoutes from './SharedRoutes';
import ResearcherRoutes from './ResearcherRoutes';
import MentorRoutes from './MentorRoutes';

const AppRoutes = () => {
  const routing = useRoutes([
    // Public Routes (Login, Signup, etc.)
    ...CommonRoutes,

    // Protected Routes wrapped in Navbar
    {
      path: '/',
      element: <Navbar />,
      children: [
        SharedRoutes,
        ResearcherRoutes,
        MentorRoutes,
      ],
    },

    {
      path: '*',
      element: <Navigate to="/login" />,
    },
  ]);

  return routing;
};

export default AppRoutes;