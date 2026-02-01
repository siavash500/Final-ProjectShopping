import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../css/Pdetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // گرفتن محصول
  useEffect(() => {
    fetch(`http://localhost:8000/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  // کلیک روی Buy
  const handleClick = async () => {
    if (!product) return;

    try {
      const response = await fetch("http://localhost:8000/api/buy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: product.id,
          price: product.price,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add product to cart");
      }

      const data = await response.json();
      console.log("Added to cart:", data);

      // بعداً می‌تونی هدایتش کنی
      // navigate("/buylist");

    } catch (error) {
      console.error("Buy error:", error);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error || !product) return <p>Product not found</p>;

  return (
    <div className="continer">
      <div className="Product-cart-continer">
        <div className="product-cart">
          <div className="product-image-continer">
            <img
              src={product.image}
              alt={product.name}
              className="image"
            />
          </div>

          <div className="product-info">
            <h2 className="pname">{product.name}</h2>

            <div className="pprice">
              <p>
                <s>${Number(product.price).toLocaleString()}</s>
              </p>

              <div className="buy">
                <button className="Favorite">Favorite</button>
                <button className="Buy" onClick={handleClick}>
                  Buy
                </button>
              </div>
            </div>

            <div className="desciption">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
