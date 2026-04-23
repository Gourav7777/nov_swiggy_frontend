import React, { useEffect } from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../utils/cartSlice';

function Cart() {
  const cartCount = useSelector((store)=>store)
  const [data, setData] = useState(cartCount.cart.items)

  const dispatch = useDispatch()
   function emptyCart(){
      
    
    dispatch(clearCart() )
   }
  console.log(cartCount.cart.items.length);


    useEffect(()=>{
    console.log(data, "inside use efect")
     setData(cartCount.cart.items)
    },[data,cartCount])

  return (
    <div style={{margin:"auto", display:"grid", justifyContent:"center"}}>

      <button style={{border:"2px solid black", backgroundColor:"green"}} onClick={emptyCart}> Clear CART</button>
    {data?.map((el) => {
            return (
              <div>
                <h1>{el.card.info.name}</h1>
                <img
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${el.card.info.imageId}`}
                  alt=""
                />
    
                <p>Price : {el.card.info.defaultPrice}</p>
               
              </div>
            );
          })}
    </div>
  )
}

export default Cart