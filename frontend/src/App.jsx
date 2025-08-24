


import React, { useState } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Layout from './Layout';
import About from './About';
import Blogs from './Blogs';
import Home from './Home';
import Login from './Login';
import ContactUs from './ContactUs';
import Advertiser from './Advertiser';
import Driver from './Driver';
import AdvertiserForm from './AdvertiserForm';
import Payment from './Payment';
import AdvertiserProfile from './AdvertiserProfile';
import DriverProfile from './DriverProfile';
import AdminProfile from './AdminProfile';
import FormSection1 from './FormSection1';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '/', element: <Home /> },
        { path: '/About', element: <About /> },
        { path: '/Blog', element: <Blogs /> },
        { path: '/Contact', element: <ContactUs /> },
        { path:'/Advertiser',element:<Advertiser/>},
        {path:'/Driver',element:<Driver/>},
        { path: '/Login', element: <Login setIsLoggedIn={setIsLoggedIn} setUserRole={setUserRole} /> },
        
       
        { path: '/advertiser-profile', element: isLoggedIn && userRole === 'advertiser' ? <AdvertiserProfile /> : <Navigate to="/Login" /> },
       
        { path: '/admin-profile', element: isLoggedIn && userRole === 'admin' ? <AdminProfile /> : <Navigate to="/Login" /> },

        
         { path: '/Payment', element: <Payment/> },
         {
          path:'/register',
          element:<FormSection1 isRegister={true} />
        },
        {
          path:'/driver-profile',
          element:<DriverProfile/>
        },
        {
          path:'/FormSection1',
          element:<FormSection1/>
        },

      ]
    }
  ]);

  return <RouterProvider router={router} />;
};

export default App;
