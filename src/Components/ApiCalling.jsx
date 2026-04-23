import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'

function ApiCalling() {

    const [data, setData] = useState([])
    useEffect(()=>{

         async function getData(){
            let res = await fetch("https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=28.4202127&lng=77.035577&carousel=true&third_party_vendor=1")
            let data = await res.json()
  
             console.log(data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
             setData(data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)

         }

           getData()

    },[])

     if(data)
     {

         return data
     }
}

export default ApiCalling