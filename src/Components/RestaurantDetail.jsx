import React from "react";
import { useState } from "react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { addItem, removeItem, clearCart } from "../utils/cartSlice";
import { useDispatch } from "react-redux";

function RestaurantDetail() {
  const [data, setData] = useState([]);

  const { id } = useParams();
  let obj = useParams();

  const dispatch = useDispatch()
  console.log(obj);

  console.log(id, "restaurantId");

  function handleCartItem(el){

      dispatch(addItem(el))
  }


  useEffect(() => {
    async function getData() {
      let res = await fetch(
        ` https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.4202127&lng=77.035577&restaurantId=${id}&submitAction=ENTER `,
      );
      let data = await res.json();

      console.log(
        data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[2].card.card
          .itemCards,
        "inside restaurantdetail",
      );
      setData(
        data.data.cards[5].groupedCard.cardGroupMap.REGULAR.cards[2].card.card
          .itemCards,
      );
    }

    getData();
  }, []);
  return (
    <div>
      <h1>Restaurant detail</h1>

      {data.map((el) => {
        return (
          <div>
            <h1>{el.card.info.name}</h1>
            <img
              src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${el.card.info.imageId}`}
              alt=""
            />

            <p>Price : {el.card.info.defaultPrice}</p>
            <Link to="/cart">
            <button onClick={()=>{
                handleCartItem(el)}} className="border bg-green-500 p-0.5">Add to Cart</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
}

export default RestaurantDetail;
