import React from 'react'
import Header from '/src/components/layouts/Header'
import { Outlet } from 'react-router-dom'
import Footer from '/src/components/layouts/Footer'

const RootLayout = () => {
  return (
    <>
    <Header />
    <Outlet />
    <Footer/>
    </>
  )
};

export default RootLayout