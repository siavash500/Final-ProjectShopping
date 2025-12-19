import { motion } from "framer-motion";
  import { useEffect, useState } from "react";
  import { useParams } from "react-router-dom";
import "../css/Home.css"
import "./Products.jsx";
import ProductList from "./Products.jsx";
export default function Home() {
  const [product, setProduct] = useState(null); // 👈 مهم
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(false);

       useEffect(() => {
      fetch(`http://localhost:8000/api/products/7}`)
        .then(res => {
          if (!res.ok) {
            throw new Error("Product not found");
          }
          return res.json();
        })
        .then(data => {
          setProduct(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError(true);
          setLoading(false);
        });
    }, []);
      if (loading) return <p>Loading...</p>;
    if (error) return <p>Product not found</p>;
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container">
          

        <div className="box-image" >
          <img src="../uploads/a.png" alt="banner" />

        </div>

        <div>
          <ProductList/>
        </div><br /><br />
          <div>




<div className="continer">
        <h1>Product Details</h1>

        <div className="Product-cart-continer">

          <h2 className="pname">{product.name}</h2>

            <div className="product-cart">
              <div className="product-image-continer">
              
              <img src={product.image} alt={product.name} className="image"/>
            </div>
            
            {/* ////////////////////////// */}
            <div className="product-info">
              
              <div className="pprice">
                <p>$120
                  <s className="">
                 ${Number(product.price).toLocaleString()}
               </s>
                </p>
               
               <div className="buy" >

                <button className="Favorite">Favorite</button>
                <button className="Buy">Buy</button>

               </div>
             </div>

              
              
              <div className="desciption" >
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis harum adipisci neque, autem eos assumenda, iste ullam fugit illo molestias minima! Saepe nobis molestiae pariatur aliquid quam a voluptas alias.
              </div>
            </div>
            </div>
        </div>
      </div>
          </div>
      </div>
      
    </motion.div>
  );
}






