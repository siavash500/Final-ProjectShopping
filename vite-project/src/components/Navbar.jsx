// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import png from "../css/img/profie.png";
import png1 from "../css/img/Home.png";
import png2 from "../css/img/shopping-cart.png";

import '../css/Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuSign, setMenuSign] = useState(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showOverlay, setShowOverlay] = useState(false);

  const [windowWidth , setWindowWidth] = useState(window.innerWidth);

  const [menuAdmin , setMenuAdmin] = useState(false);

  const navigate = useNavigate();

  const handleSignClick = () => navigate('/register');
  const handleLoginClick = () => navigate('/login');
  const handleAdminClick = () => navigate('/adminuser');
  const handleDashboardClick = () => navigate('/dashboard');
  function showHint(str) {
    setQuery(str);

    if (!str.trim()) {
      setResults([]);
      setShowOverlay(false);
      return;
    }

    fetch(`http://localhost:8000/api/products?search=${encodeURIComponent(str)}`)
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setShowOverlay(true);
      })
      .catch(err => console.log(err));
  }

  useEffect(() => {
    if (results.length === 0) {
      setShowOverlay(false);
    }
  }, [results]);
  
  //update windowresize

  useEffect(()=> {
    const handleWidth = () => setWindowWidth (window.innerWidth);

    window.addEventListener('resize',handleWidth);
    
    return () => window.removeEventListener('resize',handleWidth);
  },[])

  return (
    <>
      <nav className="navbar">
      <div className="left-navbar">
        <div className="navbar-top">

          <div className="logo">
            <p> 🛍️ <span>MyShop</span> </p>
          </div>

            {/* SEARCH */}
            <div className="search">
              <input
                id="live_search"
                placeholder="Search in My Shop"
                value={query}
                onChange={(e) => showHint(e.target.value)}
                
              />

              {showOverlay && (
                <div className="search-results">
                  {results.map(product => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="search-item"
                      onClick={() => setShowOverlay(false)}
                    >
                      
                      <div>
                        <p>{product.name}</p>
                        
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
        </div>

              
          
          {/* auth buttons */}
      <div className="shop">
        <div className="btn-box-first">
          <img
            src={png}
            alt="menu"
            className="img-btn"
            onClick={() => setMenuSign(!menuSign)}
          />
        </div>

        {menuSign && (
          <div className="btn-box">
            <button className="sign" onClick={handleSignClick}>Sign</button>
            <button className="login" onClick={handleLoginClick}>Login</button>
          </div>
        )}

        <button className="sign" onClick={handleSignClick}>Sign</button>
        <button className="login" onClick={handleLoginClick}>Login</button>
      </div>
        
      </div>

      
      
      {/* //////////////////////PAGES//////////////////// */}
      <div className='bottom-nav' >
        <div
            className="menuhumberger2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="box"></div>
            <div className="box"></div>
            <div className="box"></div>
          </div>

          {/* 🔴 ul دست نخورده */}
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <div className="menuhumberger23" onClick={() => setMenuOpen(false)}>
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
      
    </nav>
       
       {windowWidth <= 860 && (
        <div className='mobile-nav' >
           <ul>
            <li><a href="/"><img src={png1} alt="Home" /></a></li>
            <li><a href="/products"><img src={png2} alt="" /></a></li>
            <li><a href="/register"><img src={png} alt="" /></a></li>
            <li><button onClick={() => setMenuAdmin(!menuAdmin)} >Admin</button></li>
          </ul>
      </div>
       )}
        <div className="shop1">
        {menuAdmin && (
          <div className="btn-box2">
            <button className="sign1" onClick={handleAdminClick
            }>Admin</button>
            <button className="login1" onClick={handleDashboardClick}>Dashboard</button>
          </div>
        )}
      </div>
    </>
  );
}
