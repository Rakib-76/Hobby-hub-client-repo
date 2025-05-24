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
import FeaturedGroups from './pages/FeatureGroup.jsx';
import DetailsGroup from './pages/DetailsGroup.jsx';
import FeatureGroup from './pages/FeatureGroup.jsx';
import UpdateGroup from './pages/UpdatedGroup.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        loader: () => fetch('https://tenth-assignment-server-phi.vercel.app/groups'),
        Component: Home
      },

      {
        path: '/groups',
        loader: () => fetch('https://tenth-assignment-server-phi.vercel.app/groups'),
        Component: FeatureGroup
      },


      {
        path: "/login",
        Component: Login
      },
      {
        path: "/register",
        Component: Register
      },

      {
        path: "/creategroup",
        element: <PrivateRoute>
          <CreateGroup></CreateGroup>
        </PrivateRoute>
      },
      {
        path: "/mygroup",

        loader: ({ params }) => fetch(`https://tenth-assignment-server-phi.vercel.app/groups?email=${params.email}`),
        element: <PrivateRoute>
          <MyGroup></MyGroup>
        </PrivateRoute>
      },
      {
        path: "/updategroup/:id",
        loader: ({ params }) => fetch(`https://tenth-assignment-server-phi.vercel.app/groups/${params.id}`),
        Component: UpdateGroup
      },
      {
        path: "/detailsGroup/:id",
        loader: ({ params }) => fetch(`https://tenth-assignment-server-phi.vercel.app/groups/${params.id}`),
        Component: DetailsGroup
      },
      {
        path: "/*",
        element: <h2>Error404</h2>,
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
