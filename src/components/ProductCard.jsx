function ProductCard({product, addCart}){
    return(
        <div className="product-Card">
            <img
                className="product-image"
                src={product.image}
                alt={product.title}
            />
            <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">${product.price}</p>
                <button className="add-to-cart-btn" onClick={()=>addCart(product)}>Add Cart</button>
            </div>
        </div>
    )
}

export default ProductCard;