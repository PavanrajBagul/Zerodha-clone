import React from "react";
import {Link} from "react-router-dom";


function Navbar() {
  return (
    
    <nav
      className="navbar navbar-expand-lg bg-white border-bottom shadow-sm py-3"
      style={{ height: "70px" }}
    >
      <div className="container">

  
        <Link className="navbar-brand" to={"/"}>
          <img
            src="/images/logo.svg"
            alt="Zerodha Logo"
            style={{ width: "150px" }}
          />
        </Link>


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="" id="navbarNav" >
          <ul className="navbar-nav flex-row ">

            <li className="nav-item me-4">
              <Link className="nav-link text-secondary" to={"/signup"}>
                Signup
              </Link>
            </li>

            <li className="nav-item me-4">
              <Link className="nav-link text-secondary" to={"/about"}>
                About
              </Link>
            </li>

            <li className="nav-item me-4">
              <Link className="nav-link text-secondary" to={"/products"}>
                Products
              </Link>
            </li>

            <li className="nav-item me-4">
              <Link className="nav-link text-secondary" to={"/pricing"}>
                Pricing
              </Link>
            </li>

            <li className="nav-item me-4">
              <Link className="nav-link text-secondary" to={"/support"}>
                Support
              </Link>
            </li>

           

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;