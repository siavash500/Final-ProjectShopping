import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ProductList from "./Products";
import "../css/Home.css";

export default function Home() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8000/api/products/1")
      .then(res => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Product not found</p>;

  return (
    <motion.main
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="home"
    >
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to My Shop</h1>
          <p>
            بهترین محصولات با کیفیت بالا  
            تجربه‌ی خریدی ساده، سریع و مطمئن
          </p>
          <button className="hero-btn">Shop Now</button>
        </div>

        <div className="hero-image">
          <img src="../uploads/wt.jpg" alt="Hero Banner" />
        </div>
      </section>

      {/* PRODUCT LIST */}
      <section className="products-section">
        <ProductList />
      </section>

      {/* PRODUCT DETAILS */}
      <section className="product-details">
        <h2>{product.name}</h2>

        <div className="product-card">
          <div className="product-image">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-info">
            <p className="price">
              <span className="old">${Number(product.price).toLocaleString()}</span>
              <span className="new">$120</span>
            </p>

            <div className="actions">
              <button className="fav">Favorite</button>
              <button className="buy">Buy</button>
            </div>

            <p className="description">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Corporis harum adipisci neque.
            </p>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
