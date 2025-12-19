import { useState } from 'react'
import {BrowserRouter , Route , Routes , Router} from "react-router-dom"
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Products from './pages/Products'
import Dashboard from './pages/Dashboard'
import ProducDetails from './pages/ProductDetails'
import "./css/App.css";
export default function App () {
  return (
    <>
      <BrowserRouter>
        <Navbar />

          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/products" element={<Products/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/product/:id" element={<ProducDetails/>}/>


          </Routes>
          

        <Footer />
      </BrowserRouter>
    </>
  )
}