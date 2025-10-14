import React from 'react';
import ReactDOM from 'react-dom/client';
import {createBrowserRouter, RouterProvider} from 'react-router-dom'

import WelcomePage from "./pages/welcomePage/welcomePage.js";
import RegistrationPage from "./pages/registrationPage/registrationPage.jsx";
import LoginPage from "./pages/loginPage/loginPage.jsx";
import MainPage from "./pages/mainPage/mainPage.jsx";

import './index.css';
import NotFoundPage from "@/pages/notFoundPage/notFoundPage.js";


const router = createBrowserRouter([
    {
        path: '/',
        element: <WelcomePage />
    },
    {
        path: '/registration',
        element: <RegistrationPage />
    },
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path: '/main',
        element: <MainPage />
    },
    {
        path: "*",
        element: <NotFoundPage />
    }
])



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
