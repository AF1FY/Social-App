import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './../Navbar/Navbar';
import { Toaster } from 'react-hot-toast';
const Layout = () => {
  return (
    <main>
      <Navbar />
      <Outlet />
      <Toaster />
    </main>
  )
}

export default Layout