import React from "react";
import logo from "/dashboardlogo.svg";
import support from "/support.svg";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoIosStats } from "react-icons/io";
import { RiBankCardFill } from "react-icons/ri";
import { FaUser } from "react-icons/fa6";
import { TiSpanner } from "react-icons/ti";
import { FaFile } from "react-icons/fa";
import { IoRocketSharp } from "react-icons/io5";
const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={logo} alt="" />
        <h2 className="sidebar-title">PURITY UI DASHBOARD</h2>
      </div>
      <ul className="sidebar-list">
        <li className="sidebar-item">
          <Link to="/" className="sidebar-link">
            <div className="link-icon">
              <FaHome />
            </div>
            Dashboard
          </Link>
        </li>
        <li className="sidebar-item">
          <Link to="/tables" className="sidebar-link">
            <IoIosStats /> Tables
          </Link>
        </li>
        <li className="sidebar-item">
          <Link to="/billing" className="sidebar-link">
            <RiBankCardFill /> Billing
          </Link>
        </li>
        <li className="sidebar-item">
          <Link to="/rtl" className="sidebar-link">
            <TiSpanner /> RTL
          </Link>
        </li>
        <div className="account-page">
          <div className="account-page-h2">ACCOUNT PAGES</div>
          <li className="sidebar-item">
            <Link to="/profile" className="sidebar-link">
              <FaUser /> Profile
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/signing" className="sidebar-link">
              <FaFile /> Sign In
            </Link>
          </li>
          <li className="sidebar-item">
            <Link to="/signup" className="sidebar-link">
              <IoRocketSharp />
              Sign Up
            </Link>
          </li>
        </div>
      </ul>
      <div className="sidebar-card">
        <img src={support} alt="" />
        <h3>Need help?</h3>
        <p>Please check our docs</p>
        <button>DOCUMENTATION</button>
      </div>
    </div>
  );
};
export default Sidebar;
