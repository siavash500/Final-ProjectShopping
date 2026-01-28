import React from 'react'
import "../css/dashboard.css";
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleBuyClick = () => navigate('/buylist');
  const handleFavoriteClick = () => navigate("/favoritelist")

  return (
    <div className='continer' >
      <div className='menudashboard'>

        <ul>
          <li><button onClick={handleBuyClick} >Buy</button></li>
          <li><button onClick={handleFavoriteClick} >Favorite</button></li>
        </ul>        
      
      </div>
    </div>
  )
}
