import { useEffect , useState} from "react";
import "../css/buylist.molude.css";
import { useNavigate } from "react-router-dom";
export default function BuyList() {
    const [orderitem , setList] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        fetch("http://localhost:8000/api/adminorderitem")
        .then(res => res.json())
        .then(data => setList(data))
        .catch(err => console.log(err));
}, []);
    const handleClick = () => {
        navigate("/dashboard")
    }
    return (
       <>
         <div className="continer203" >

            <div className="boxClick" >
                <button onClick={handleClick} className="btn">Back</button>
            </div>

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
         </div>
       </>
    )
}