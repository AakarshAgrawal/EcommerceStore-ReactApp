import Cart from './Cart';
import NavBar from './NavBar'
import Products from './Products'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
const HomePage = () => {
  
  return (
    <div>
        <NavBar/>
        <Routes>
            <Route path='/' element={<Products/>}></Route>
            <Route path='/Cart' element ={<Cart/>}></Route>
        </Routes>
    </div>
  )
}

export default HomePage