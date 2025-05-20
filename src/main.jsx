import { Component, StrictMode } from 'react'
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
import CreateGroup from './pages/CreateGroup.jsx';
import MyGroup from './pages/MyGroup.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:HomeLayout,
    children:[
      { index: true, Component:Home},
      
      
      {
        path:"/login",
        Component:Login
      },
      {
        path:"/register",
        Component:Register
      },
      {
        path:"/creategroup",
        element:<PrivateRoute>
          <CreateGroup></CreateGroup>
        </PrivateRoute>
      },
      {
        path:"/mygroup",
        element:<PrivateRoute>
         <MyGroup></MyGroup>
        </PrivateRoute>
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
