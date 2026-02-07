// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import png from "../css/img/images.png";
import '../css/Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuSign, setMenuSign] = useState(false);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showOverlay, setShowOverlay] = useState(false);

  const navigate = useNavigate();

  const handleSignClick = () => navigate('/register');
  const handleLoginClick = () => navigate('/login');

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

  return (
    <nav className="navbar">
      <div className="left-navbar">
        <div className="navbar-top">

          <div className="logo">
            <p>🛍️</p>
          </div>

            {/* SEARCH */}
            <div className="search">
              <input
                id="live_search"
                placeholder="Search products..."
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
                      <img src={product.image} alt={product.name} />
                      <div>
                        <p>{product.name}</p>
                        <span>${Number(product.price).toLocaleString()}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

          {/* همبرگر */}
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
    </nav>
  );
}
