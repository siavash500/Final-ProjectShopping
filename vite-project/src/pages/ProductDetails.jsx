  import { use, useEffect, useState } from "react";
  import { useParams } from "react-router-dom";
  import '../css/Pdetails.css'
  export default function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null); // 👈 مهم
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [BuyProduct , setBuyProduct] = useState(null);
    
    useEffect(() => {
      fetch(`http://localhost:8000/api/products/${id}`)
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
    }, [id]);


       //////////////////////////
    //BuyClick
    const handleClick = () => {
      setBuyProduct(product)
    }


    ///test 

    useEffect(() => {
      if (BuyProduct) {
        console.log("Bought product:", BuyProduct);
      }
    }, [BuyProduct]);






    // ⛔ ترتیب این شرط‌ها خیلی مهمه
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Product not found</p>;
    return (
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
                <button className="Buy" onClick={handleClick}>Buy</button>

               </div>
             </div>

              
              
              <div className="desciption" >
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis harum adipisci neque, autem eos assumenda, iste ullam fugit illo molestias minima! Saepe nobis molestiae pariatur aliquid quam a voluptas alias.
              </div>
            </div>
            </div>
        </div>
      </div>
    );
  }
