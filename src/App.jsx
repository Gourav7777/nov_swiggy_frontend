import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Body from './Components/Body'
import ApiCalling from './Components/ApiCalling'
import { Outlet } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './utils/store'
function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>

    <div>

  
     <Header/>
     {/* <Body/> */}

     <Outlet/>
     <Footer/>


    </div>
    </Provider>
  )
}

export default App
