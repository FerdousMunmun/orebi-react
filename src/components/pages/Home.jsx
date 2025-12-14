import React from 'react'
import Footer from '/src/components/layouts/Footer'
import Header from '/src/components/layouts/Header'
import Shop from '/src/components/pages/Shop'
import Ads from '/src/components/layouts/Ads'
import NewArrival from '/src/components/layouts/NewArrival'
import Bestsellers from '/src/components/layouts/Bestsellers'

const Home = () => {
  return (
   <>
   <Header />
   <Shop/>
   <Ads/>
   <NewArrival/>
   <Bestsellers/>
   <Footer/>
   </>
  )
};

export default Home