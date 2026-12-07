import React, { useEffect, useState } from 'react'
import Header from "./components/Header"
import Footer from './components/Footer'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Carts from './pages/Carts'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import Signup from './pages/auth/Signup'
import Login from './pages/auth/Login'
import { SplashScreen } from './components/SplashScreen'


const PublicLayout = ({ children }) => (
  <div className=' flex flex-col min-h-screen'>
    <Header />
    <main className=' grow'>
      {children || <Outlet />}
    </main>
    <Footer />
  </div>
)

const AuthLayout = ({ children }) => (
  <div className=' flex flex-col min-h-screen'>
    <main className=' grow'>
      {children || <Outlet />}
    </main>
  </div>
)

const App = () => {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BrowserRouter>
      {
        loading ? (
          <SplashScreen />
        ) : (
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path='/' element={<Home />} />
              <Route path='/about' element={<About />} />
              <Route path='/blog' element={<Blog />} />
              <Route path='/contact' element={<Contact />} />
              <Route path='/cart' element={<Carts />} />
              <Route path='/product' element={<Product />} />
              <Route path='/product-details' element={<ProductDetails />} />
              <Route path='/product-details/:id' element={<ProductDetails />} />
            </Route>

            <Route element={<AuthLayout />}>
              <Route path='/signup' element={<Signup />} />
              <Route path='/login' element={<Login />} />
            </Route>
          </Routes>
        )
      }
    </BrowserRouter>
  )
}

export default App