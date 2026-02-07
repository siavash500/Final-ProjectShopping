import { useEffect, useState } from 'react';
import "../css/dashboard.css";
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);// عرض فعلی مرورگر رو دخیره میکنه
  const [showBuyList, setShowBuyList] = useState(false);
  const [orderitem, setOrderItem] = useState([]);

  const navigate = useNavigate();

  // ===== Track window resize =====
  useEffect(() => {
    //handleresize در واقعا یک متغیر که توش ما داریم
    //size ضفحه با هر تغیر رو ذخیره میکنم
    const handleResize = () => setWindowWidth(window.innerWidth);
    //اینجا به مرورگر میگه هروقت resize شد تابع رو صدا بزن
    window.addEventListener('resize', handleResize);
    //وقتی کامپوننت پاک شد یا دوباره اجرا شد event قبلی پاک بشه
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ===== Handle clicks =====
  const handleBuyClick = () => {
    if (windowWidth >= 1024) {
      // دسکتاپ: همان صفحه
      setShowBuyList(true);
    } else {
      // موبایل: برو به صفحه جدا
      navigate("/buylist");
    }
  };

  const handleFavoriteClick = () => {
    if (windowWidth >= 1024) {
      // دسکتاپ: همان صفحه
      setShowBuyList(false);
      navigate("/favoritelist"); // یا می‌تونی مثل BuyList همان صفحه نمایش بده
    } else {
      // موبایل: صفحه جدا
      navigate("/favoritelist");
    }
  };

  // ===== Fetch order items =====
  useEffect(() => {
    fetch("http://localhost:8000/api/adminorderitem")
      .then(res => res.json())
      .then(data => setOrderItem(data))
      .catch(err => console.log(err));
  }, []);

  // ===== JSX =====
  return (
    <div className='continer12'>
      <div className='menudashboard'>
        <div className='main-content'>
          <ul>
            <li>
              <button className='btn' onClick={handleBuyClick}>BuyList</button>
            </li>
            <li>
              <button className='btn' onClick={handleFavoriteClick}>Favorite</button>
            </li>
          </ul>
        </div>
      </div>

      <div className='right'>
        {/* دسکتاپ: نمایش BuyList همان صفحه */}
        {windowWidth >= 1024 && showBuyList && (
          <div className="buylist-desktop">
            <h1>Admin - OrderItem</h1>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>OrderID</th>
                  <th>ProductID</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {orderitem.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.order_id}</td>
                    <td>{item.product_id}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price}</td>
                    <td>{new Date(item.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
