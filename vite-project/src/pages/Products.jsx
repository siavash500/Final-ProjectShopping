import { useEffect, useState } from "react";
import "../css/Products.css";
export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/products")
      .then(res => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="continer">

      <h1>Products</h1>

      <div className="products-grid">
  {products.map(product => (
    <div className="product-card" key={product.id}>
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23f5f5f5'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='16' fill='%23999' text-anchor='middle' dy='.3em'%3Eتصویر محصول%3C/text%3E%3C/svg%3E";
          }}
        />
        {/* برای نمایش تخفیف یا وضعیت محصول */}
        {/* {product.discount && (
          <span className="product-badge">%{product.discount} تخفیف</span>
        )} */}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="current-price">${product.price.toLocaleString()}</span>
          {/* برای نمایش قیمت قبلی */}
          {/* {product.oldPrice && (
            <span className="old-price">${product.oldPrice.toLocaleString()}</span>
          )} */}
        </div>
        
        {/* دکمه افزودن به سبد خرید (اختیاری) */}
        {/* <button className="add-to-cart-btn">
          افزودن به سبد خرید
        </button> */}
      </div>
    </div>
  ))}
</div>


    </div>
  );
}
