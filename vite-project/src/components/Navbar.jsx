// src/components/Navbar.jsx
import React from 'react';
import '../css/Navbar.css'; // فایل استایل جدا

export default function Navbar () {
  return (

    <>
      <nav className="navbar">
      <div className="box-top">
        <div className='menu'>
            <a href="#">
              <img src="../uploads/b.png" alt="asd" />
            </a>
        </div>
        <div className='logo' >
          🛍️ My Shop
        </div>  
        <div className='shop'>
            <a href="#">
              <img src="../uploads/c.png" alt="asd" />
            </a>
        </div>
      </div><br />

      <div className='other' >
        <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/dashboard">Dashboard</a></li>
      </ul>
      </div>
    </nav><br /><br />
    
    </>
  );
};


