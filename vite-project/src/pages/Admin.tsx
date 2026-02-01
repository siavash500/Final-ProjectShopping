import { useEffect , useState } from "react";

import styles from "../css/Admin.module.css";


export default function AdminPage () {
    const [users , setUser] = useState([]);
    const [orders , setOrder] = useState([]);
    const [orderitem , setOrderItem] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:8000/api/adminpage")
        .then(res=>res.json())
        .then(data=>setUser(data))
        .catch(err=> console.log(err));
    },[]);
    useEffect(()=>{
        fetch("http://localhost:8000/api/adminorder")
        .then(res=>res.json())
        .then(data=>setOrder(data))
        .catch(err=> console.log(err));
    },[]);
    useEffect(()=>{
        fetch("http://localhost:8000/api/adminorderitem")
        .then(res=>res.json())
        .then(data=>setOrderItem(data))
        .catch(err=> console.log(err));
    },[]);

    return (
        <div className={styles.adminContainer}>

      <h1>Admin - Users</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{new Date(user.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table><br /><br />
       <h1>Admin - Item</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>UserID</th>
            <th>TotalPrice</th>
            
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.user_id}</td>
              <td>{order.total_price}</td>
              <td>{new Date(order.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table><br /><br />
       <h1>Admin - OrderItem</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>OrderID</th>
            <th>ProductID</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {orderitem.map(value => (
            <tr key={value.id}>
              <td>{value.id}</td>
              <td>{value.order_id}</td>
              <td>{value.product_id}</td>
              <td>{value.quantity}</td>
              <td>{value.price}</td>
              <td>{new Date(value.created_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table><br /><br />
    </div>
    );
}