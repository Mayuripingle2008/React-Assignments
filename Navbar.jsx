import React from "react";
import logoMayuri from "../assets/logoMayuri.jpg";
import { Link } from "react-router-dom";
import { FaRegUser, FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="custom-navbar">

      {/* Top Heading 
      <div className="top-title">
        🍦 Mayuri Ice Cream Parlour 🍦
      </div>*/}

      {/* Navbar Content */}
      <div className="navbar-content">

       {/*<div className="left-section">
          <Link to="/">
            <img src={logoMayuri} alt="Logo" className="logo" />
          </Link>
        </div>*/}

        {/* Left Side Logo */}
        <Link className="navbar-brand" to="/">
          <img
            src={logoMayuri}
             alt=" Mayuri Logo" 
             className="logo"
              />
          </Link>

          <h2 className="brand-title">
            🍦 Mayuri Ice Cream Parlour 🍦
          </h2>
        

        {/* Center Menu */}
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/offers">Offers</Link></li>
          <li><Link to="/franchise">Franchise</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Right Side */}
        <div className="right-section">
          <Link to="/cart" className="icon">
            <FaShoppingCart />
          </Link>

          <Link to="/login" className="icon">
            <FaRegUser />
          </Link>

          <input
            type="search"
            placeholder="Search Ice Cream..."
            className="search-box"
          />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;