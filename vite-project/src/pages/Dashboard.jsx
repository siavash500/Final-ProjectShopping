import React from 'react'
import "../css/dashboard.css";
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const handleBuyClick = () => navigate('/buylist');
  const handleFavoriteClick = () => navigate("/favoritelist")

  return (
    <>
      <div className='continer12' > 
         <div className='menudashboard'>
        <div className='main-content' >
          <ul>
            <li><button className='btn'>BuyList</button></li>
            <li><butotn className='btn'>Favorite</butotn></li>
          </ul>     
        </div>
      </div>
        <div className='right'>
          wasdwd
        </div>
    </div>
    </>
  )
}
