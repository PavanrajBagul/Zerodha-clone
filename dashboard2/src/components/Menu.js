import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Link } from "react-router-dom";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) =>{
    setSelectedMenu(index);
  };

  const handleProfileClick = (index) =>{
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";
  

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus mt-3">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
             
            >
              <p className={selectedMenu == 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
              
            >
              <p className={selectedMenu == 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
              
            >
              <p className={selectedMenu == 2 ? activeMenuClass : menuClass} >
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
              
            >
              <p className={selectedMenu == 3 ? activeMenuClass :menuClass}  >
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            
            >
              <p className={selectedMenu == 4 ? activeMenuClass :menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(5)}
              
            >
              <p className={selectedMenu == 5 ? activeMenuClass :menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        

  

<div className="profile">

  <div className="dropdown">

    <button
      className="avatar mb-3 btn btn-secondary dropdown-toggle"
      type="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    >
      ZU
    </button>

    <ul className="dropdown-menu">

      <li><button className="dropdown-item" type="button">Profile</button> </li>
      <li><button className="dropdown-item" type="button">Setting</button> </li>
      <li><button className="dropdown-item" type="button"> Help</button> </li>
      <li><button  className="dropdown-item text-danger"type="button"> Logout </button></li>

    </ul>

  </div>

  <p className="username ">
    USERID
  </p>

</div>



         


      </div>
    </div>
  );
};

export default Menu;
