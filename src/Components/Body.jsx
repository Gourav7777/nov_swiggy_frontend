import React from "react";
import RestaurantCard from "./RestaurantCard";
import ApiCalling from "./ApiCalling";
import { useState } from "react";
import { useEffect } from "react";
import Search from "./Search";

function Body() {
  const allRestaurantData = ApiCalling();

  const [allData, setAlldata] = useState(allRestaurantData);
  const [rating, setRating] = useState(false);
  const [reset, setReset] = useState(false);
  // console.log(allRestaurantData, "allrestaurants");

  function handleRating() {
    setAlldata(
      allRestaurantData.filter((el) => {
        return el.info.avgRating >= 4.6;
      }),
    );

    setRating(true);
    setReset(false);
  }

  function handlReset() {
    setAlldata(allRestaurantData);
    setRating(false);
    setReset(true);
  }

  useEffect(() => {
    if (allRestaurantData.length) {
      setAlldata(allRestaurantData);
    }
  }, [allRestaurantData]);

  return (
    <div className="p-5 w-4/5 m-[auto]">
      <h1 className="font-bold text-2xl">Restaurants Near Me</h1>

      <button
        onClick={handleRating}
        className={
          rating
            ? "border rounded-2xl w-[100px] p-1 bg-amber-200"
            : "border rounded-2xl w-[100px] p-1"
        }
      >
        Rating 4.3 +
      </button>

      <button
        onClick={handlReset}
        className={
          reset
            ? "ml-2 border rounded-2xl w-[100px] p-1 bg-amber-200"
            : "ml-2 border rounded-2xl w-[100px] p-1"
        }
      >
        Reset
      </button>

      <div>
        <Search  allRestaurantData = {allRestaurantData}   setAlldata={setAlldata}/>
      </div>

      <div className="flex flex-wrap">
        {allData?.map((el) => {
          return <RestaurantCard restaurant={el} />;
        })}
      </div>
    </div>
  );
}

export default Body;
