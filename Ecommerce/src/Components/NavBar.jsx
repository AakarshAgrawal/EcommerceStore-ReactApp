import React from 'react'
import { useDispatch } from 'react-redux'
import { filterCategory } from '../redux/ProductSlice';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
const NavBar = () => {
     
   const cartcount = useSelector(state => state.product.cart.length)

    const dispatch = useDispatch();
   const  HandleSelectChange =(e) =>{
         dispatch(filterCategory(e.target.value))
    }
  return (
    <div className='Navbar'>
        <div className='Logo'>MyStore</div>
        <div className='Header'>
                <span>Home</span>
                <Link to='/' ><span ><select  onChange={HandleSelectChange} className='Dropdown' name="Products" id="">
                    <option value="all">All Products</option>
                    <option value="men's clothing">Men</option> 
                    <option value="women's clothing">Women</option>
                    <option value="jewelery">Jewelery</option>
                    <option value="electronics">Electronics</option>
                    </select></span></Link>
                <span>About</span>
               <Link to='/Cart'> <span>Cart {cartcount} items</span></Link>
        </div>
    </div>
  )
}

export default NavBar