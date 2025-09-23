import React, { useState } from 'react'
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Components/Layout/Layout';
import AuthContextProvider from './Context/AuthContext';
import ProtectedRoute from './Components/ProtectedRoute';
import Profile from './Pages/Profile/Profile';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PostDetails from './Pages/PostDetails/PostDetails';

const App = () => {
    const queryClient = new QueryClient();
    const router = createBrowserRouter([
        {
            path: '',
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <ProtectedRoute> <Home /> </ProtectedRoute>
                },
                {
                    path: "/profile",
                    element: <ProtectedRoute> <Profile /> </ProtectedRoute>
                },
                {
                    path: "/postDetails/:id",
                    element: <ProtectedRoute> <PostDetails /> </ProtectedRoute>
                },
                {
                    path: "/login",
                    element: <Login />
                },
                {
                    path: "/register",
                    element: <Register />
                }
            ]
        },
    ])
    return (
        <AuthContextProvider>
            <QueryClientProvider client={queryClient} >
                <RouterProvider router={router} />
            </QueryClientProvider>
        </AuthContextProvider>

    )
}

export default App