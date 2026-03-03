
import { Suspense, useState } from 'react'
import './App.css'
import Bottles from './Component/Bottles'
import Navbar from './Component/Navbar'
const bottlePromises =fetch("./bottole.json")
.then((res)=> res.json())
function App() {
  const [cart ,setCart] =useState([]);

  const handleAddToCart =(bottle)=> {
    alert("add cart")
    const newCart = [...cart,bottle]
    setCart(newCart)
  }

  return (
   
    <div>
    <Navbar cart = {cart.length} />
  <Suspense fallback = "bottle is coming">
      <Bottles  bottlePromises = { bottlePromises} handleAddToCart = {handleAddToCart} />
  </Suspense>

    </div>

  )
}

export default App
