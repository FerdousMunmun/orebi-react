
import './App.css'


import RootLayout from '/src/components/layouts/RootLayout'
import{ Routes, Route} from 'react-router-dom'
import Home from '/src/components/pages/Home'
import Shop from '/src/components/pages/Shop'
import Error from '/src/components/pages/Error'
import About from '/src/components/pages/About'
import Contact from '/src/components/pages/Contact'


function App() {
  

  return (
    <>
     <Routes>
      <Route path='/' element={<RootLayout />} />
      <Route index element={<Home />} />
      <Route path='shop' element={<Shop />} />
      <Route path='about' element={<About />} />
      <Route path='contact' element={<Contact />} />
      <Route path='*' element={<Error />} />
      
     </Routes>
    </>
  )
}

export default App
