// src/components/Navbar.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import png from "../css/img/images.png";
import '../css/Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // کنترل 
  // منوی موبایل
  const [menuSign , setMenuSign] = useState(false);
  

  const navigate = useNavigate();

  const handleSignClick = () => navigate('/register');
  const handleLoginClick = () => navigate('/login');

  return (

    <nav className="navbar">
      
      {/* بالای navbar: لوگو و همبرگر موبایل */}
      <div className="navbar-top">
        <div className="logo">
          🛍️ <span>My Shop</span>
        </div>

        {/* همبرگر موبایل */}
        <div 
          className="menuhumberger2" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="box"></div>
          <div className="box"></div>
          <div className="box"></div>
        </div>

        
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <div className="menuhumberger23" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`box ${menuOpen ? 'open' : ''}`}></div>
            <div className={`box ${menuOpen ? 'open' : ''}`}></div>
            <div className={`box ${menuOpen ? 'open' : ''}`}></div>
          </div>

          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a href="/adminuser">adminuser</a></li>

        </ul>

      

      </div>

      {/* لینک‌های ناوبری */}
      

      {/* دکمه‌های ثبت نام و ورود */}
      <div className="shop">

  {/* آیکن برای موبایل */}
  <div className='btn-box-first'>
    <img 
      src={png} 
      alt="menu" 
      className='img-btn'
      onClick={() => setMenuSign(!menuSign)} // تغییر state با کلیک
    />
  </div>

  {/* دکمه‌ها که toggle می‌شوند */}
  {menuSign && (
    <div className='btn-box'>
      <button className="sign" onClick={handleSignClick}>Sign</button>
      <button className="login" onClick={handleLoginClick}>Login</button>
    </div>
  )}
  {/* دکمه‌های دسکتاپ */}
  <button className="sign" onClick={handleSignClick}>Sign</button>
  <button className="login" onClick={handleLoginClick}>Login</button>
  
</div>


    </nav>
  );
}
