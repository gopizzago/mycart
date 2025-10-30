import { useState } from 'react'

import ProductCard  from './components/ProductCard';
import Cart from './components/Cart';

import './App.css'

function App() {
  const [cart, setCart] = useState([]);
  const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 59.99,
    image: "https://picsum.photos/id/1062/600/400", // headphones-like
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 89.99,
    image: "https://picsum.photos/id/903/600/400", // watch-like
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 39.99,
    image: "https://picsum.photos/id/1080/600/400", // speaker-like
  },
];

const addCart=(product)=>{
  setCart((prev)=>{
    const existing = prev.find((item)=>item.id === product.id);
    if(existing){
      //increase quantity
        return prev.map((item) => item.id === product.id
        ?{...item, quantity:item.quantity+1}:item
        )
    }
    return [...prev, {...product, quantity:1}];
  })
}
const removeCart=(id)=>{
  setCart((prev)=> prev.filter((item) => item.id != id));
}
  return (
    <div>
      <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", padding: "40px" }}>
        {
          products.map((product)=>(
            <ProductCard key={product.id} product={product} addCart={addCart}/>
          ))
        }
      </div>
      <br/>
      <Cart cart={cart} removeCart={removeCart}/>
    </div>
  )
}

export default App
