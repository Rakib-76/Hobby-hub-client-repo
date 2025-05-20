import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import HomeLayout from './layouts/HomeLayout.jsx';
import Home from './pages/Home.jsx';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import AuthProvider from './Contexts/AuthProvider.jsx';
import PrivateRoute from './Contexts/PrivateRouter.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:HomeLayout,
    children:[
      { index: true, element: <PrivateRoute>
        <Home></Home>
      </PrivateRoute> },
      {
        path:"/login",
        Component:Login
      },
      {
        path:"/register",
        Component:Register
      },
   
    ]

  },

     
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
       <RouterProvider router={router} />
   </AuthProvider>
  </StrictMode>,
)
