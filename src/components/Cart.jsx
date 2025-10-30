function Cart({cart, removeCart}){
    const total = cart.reduce((accumulator, curr)=> accumulator+curr.price*curr.quantity,0);
    console.log(cart);
    return(
        <div className="cart">
            <h2>🛒 Your Cart</h2>
            {cart.length === 0 ? (
                <p>No items added yet.</p>
            ) : (
                <>
                    <ul className="cart-list">
                        {cart.map((item) => (
                        <li key={item.id} className="cart-item">
                            <img src={item.image} alt={item.title} className="cart-image" />
                            <div className="cart-details">
                            <h4>{item.title}</h4>
                            <p>${item.price.toFixed(2)} × {item.quantity}</p>
                            <button
                                className="remove-btn"
                                onClick={() => removeCart(item.id)}
                            >
                                Remove
                            </button>
                            </div>
                        </li>
                        ))}
                    </ul>
                    <div style={{border:"solid"}}/>
                    <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>
                </>
            )}
    </div>
    )
}

export default Cart;