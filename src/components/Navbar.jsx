import React from "react";
import { IoMdSearch } from "react-icons/io";
import { IoPerson } from "react-icons/io5";
import { IoMdSettings } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
function Navbar() {
  return (
    <div>
      <>
        <div className="navbar">
          <div className="navbar-titles">
            <h2>Pages/Dashboard</h2>
          </div>
          <div className="navbar-box">
            <div className="navbar-input">
              <IoMdSearch />
              <input placeholder="Type here..." type="text" />
            </div>
            <div className="navbar-icons">
              <div className="sign-in">
                <IoPerson />
                <h4 className="nav-icons-h4">Sign In</h4>
              </div>
              <IoMdSettings />
              <IoMdNotifications />
            </div>
          </div>
        </div>
      </>
    </div>
  );
}

export default Navbar;
