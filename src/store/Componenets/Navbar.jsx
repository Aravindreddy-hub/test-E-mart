import React from 'react'
import { Link } from 'react-router-dom';
import Mobilepage from '../pages/Mobilepage';
const Navbar = () => {
  return (
    <>
      <div className="nav-section">
        <div className="title">
          <h1>E-Mart</h1>
        </div>
        <div className="search-bar">
          <input type="text" placeholder="Search for products..." />
        </div>
        <div className="user">
          <div className="user-detail">
            signin/signup
          </div>
          <div className="cart">
            cart
          </div>
        </div>
      </div>

      <div className="sub-menu">
        <ul >
          
          <li>Fridge</li>
         <Link to="/mobiles"><li>Mobile</li></Link>
          <li>Tv</li>
          <li>Computer</li>
          <li>Laptop</li>
          <li>Washing Machine</li>
          <li>Air Conditioner</li>
          <li>Kitchen Appliances</li>
          <li>Home Appliances</li>
        </ul>
          
        
      </div>
    </>
  )
}

export default Navbar
