import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

function Search({allRestaurantData, setAlldata}) {
    const [searchedText, setSearchedtext] = useState("")


    useEffect(()=>{

        setAlldata(allRestaurantData.filter((el)=>{
            return el.info.name.toLowerCase().includes(searchedText.toLowerCase())
        }))

    },[searchedText])
  

    console.log(allRestaurantData, "searched")
  return (
    <div className='mt-5'>

        <input onChange={(e)=>setSearchedtext(e.target.value)} className='border p-2 rounded-2xl' placeholder='Search here...'/>
    </div>
  )
}

export default Search