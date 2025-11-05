import Home from "./home"
import Product from "./product"
import Formvalid from "./formvalid"
import { useState } from "react"
import About from "./about"
import {BrowserRouter as Router,Routes,Route, Link} from 'react-router-dom'
import "./App.css"
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NavScrollExample from "./components/Navbar"

function App() {
  const [users, setUsers] = useState(null)
  const [cartData, setCartData] = useState([])
  
  const handleUserSubmit = (data) => {
    setUsers(data)
  }
  
  const handleAddToCart = (item) => {
    setCartData(prev => [...prev, item])
  }
  //const handy=(event)=>{
  //event.preventDefault()
 //}
  
  return (
    <main>

      <div className="dd">
        <h1 className="header">E-COMMERCE APPLICATION</h1>
        <Router>
          <NavScrollExample/>
          <Routes>
            <Route path="/" element={<Home users={users}/>} />
            <Route path="/product" element={<Product cartData={cartData} onAddToCart={handleAddToCart}/>}/>
            <Route path="/formvalid" element={<Formvalid onSubmit={handleUserSubmit}/>} />
            <Route path="/about" element={<About/>}/>
          </Routes>
        </Router>
      </div>
      
    </main>
  )
}

export default App
 
     