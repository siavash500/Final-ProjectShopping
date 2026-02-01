

export default function BuyList() {

    useEffect(() => {
  fetch("http://localhost:8000/api/order-items")
    .then(res => res.json())
    .then(data => setItems(data));
}, []);

    return (
        <div>
            {items.map(item => (
            <div key={item.id}>
                <h3>{item.product.name}</h3>
                <p>Price: {item.price}</p>
                <p>Quantity: {item.quantity}</p>
            </div>
            ))}

        </div>
    )
}