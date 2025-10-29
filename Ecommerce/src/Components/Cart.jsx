import React from 'react'
import { useSelector } from 'react-redux'
const Cart = () => {
 const cart = useSelector((state) => state.product.cart)

  return (
    <div>
   {
    cart.map((value) => (
            <div className="Product-card" key={value.id}>
            <div>
              <img src={value.image} alt="" />
            </div>
            <div className="Product-details">
              <h2>{value.title}</h2>
              <h3>{value.price}</h3>
              <h1>{value.quantity}</h1>
            </div>
        </div>
    ))
   }

    </div>
  )
}

export default Cart