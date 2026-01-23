// src/components/Navbar.jsx
import React from 'react';
import '../css/Navbar.css'; // فایل استایل جدا
import {useNavigate} from "react-router-dom";
export default function Navbar () {
  
  const navigate = useNavigate();

  const handleSignClick = () => {
    navigate('/register');
  }
  const handleLoginClick = () => {
    navigate('/login')
  }

  return (

    <>
      <nav className="navbar">

      <div className="box-top">

        

        <div className='other' >
          
          <div className='logo' >
          🛍️ My Shop
          </div>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
          </ul>
        </div>

        
      {/* the login button */}
        <div className='shop'>
            
              {/* <img src="../uploads/c.png" alt="asd" /> */}
              <button className='sign' onClick={handleSignClick}>Sign</button>
              <button className='login' onClick={handleLoginClick}>login</button>
            
        </div>

      </div><br />

      
    </nav><br /><br />
    
    </>
  );
};


