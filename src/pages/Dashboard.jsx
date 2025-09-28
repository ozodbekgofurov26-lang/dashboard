import React from "react";
import { FaFileLines } from "react-icons/fa6";
import chakra from "/chakra.svg";
import middle from "/middle-svg.svg";
import { IoWallet } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";
import { FaShoppingCart } from "react-icons/fa";
import { FaLongArrowAltRight } from "react-icons/fa";
import CardinalAreaChart from "../components/CardinalAreaChart";
import LineBarChart from "../components/LineBarChart";
import { IoMdNotifications } from "react-icons/io";
// import { Table, Toolbar } from "@mui/material";
import CustomizedTables from "../components/Table";

function Dashboard() {
  return (
    <div>
      <div className="dashboard">
        <h3 className="dashboard-h3">Dashboard</h3>
        <div className="dashboard-box">
          <div className="dashboard-card">
            <div className="card-t1tles">
              <h3>Today's money</h3>
              <div className="card-texts">
                <h2>$53,000</h2>
                <p>+55%</p>
              </div>
            </div>
            <div className="card-1con">
              <IoWallet />
            </div>
          </div>
          <div className="dashboard-card">
            <div className="card-t1tles">
              <h3>Today's money</h3>
              <div className="card-texts">
                <h2>$53,000</h2>
                <p>+55%</p>
              </div>
            </div>
            <div className="card-1con">
              <TbWorld />
            </div>
          </div>
          <div className="dashboard-card">
            <div className="card-t1tles">
              <h3>Today's money</h3>
              <div className="card-texts">
                <h2>$53,000</h2>
                <p>+55%</p>
              </div>
            </div>
            <div className="card-1con">
              <FaFileLines />
            </div>
          </div>
          <div className="dashboard-card">
            <div className="card-t1tles">
              <h3>Today's money</h3>
              <div className="card-texts">
                <h2>$53,000</h2>
                <p>+55%</p>
              </div>
            </div>
            <div className="card-1con">
              <FaShoppingCart />
            </div>
          </div>
        </div>
        <div className="dashboard-middle">
          <div className="chakra-card">
            <div className="card-left">
              <div className="left-texts">
                <h3>Built by developer</h3>
                <h2>Purity UI Dashboard</h2>
                <p>
                  From colors, cards, typography to complex elements, you will
                  find the full documentation.
                </p>
              </div>
              <button>
                Read more <FaLongArrowAltRight />
              </button>
            </div>
            <div className="card-right">
              <img src={chakra} alt="" />
            </div>
          </div>
          <div className="middle-img">
            <img src={middle} alt="" />
          </div>
        </div>
        <div className="dashboard-bottom">
          <div className="bottom-left">
            {" "}
            <div className="linebar">
              <LineBarChart />
            </div>
            <div className="linebar-titles">
              <div className="linebar-h3">Active Users</div>
              <div className="linebar-texts">
                <h4 className="linebar-h4">(+23)</h4>
                <p className="linebar-p">then last week</p>
              </div>
            </div>
            <div className="linebar-static">
              <div className="users">
                <div className="user-card">
                  <div className="user-icon">
                    {" "}
                    <IoWallet />
                  </div>
                  <h3 className="user-h3">Users</h3>
                </div>
                <h3 className="users-h3">32,984</h3>
                <div className="btm-line"></div>
              </div>
              <div className="users">
                <div className="user-card">
                  <div className="user-icon">
                    {" "}
                    <IoWallet />
                  </div>
                  <h3 className="user-h3">Users</h3>
                </div>
                <h3 className="users-h3">32,984</h3>
                <div className="btm-line"></div>
              </div>
              <div className="users">
                <div className="user-card">
                  <div className="user-icon">
                    {" "}
                    <IoWallet />
                  </div>
                  <h3 className="user-h3">Users</h3>
                </div>
                <h3 className="users-h3">32,984</h3>
                <div className="btm-line"></div>
              </div>
              <div className="users">
                <div className="user-card">
                  <div className="user-icon">
                    {" "}
                    <IoWallet />
                  </div>
                  <h3 className="user-h3">Users</h3>
                </div>
                <h3 className="users-h3">32,984</h3>
                <div className="btm-line"></div>
              </div>
            </div>
          </div>
          <div className="bottom-right">
            <div className="right-titles">
              <h2>Sales overview</h2>
              <div className="right-texts">
                <h3>(+5) more</h3>
                <h4> in 2021</h4>
              </div>
            </div>
            <div className="bar">
              <CardinalAreaChart />
            </div>
          </div>
        </div>
        <div className="dashboard-table">
          <div className="table">
            <CustomizedTables />
          </div>
          <div className="dashboard-orders">
            <div className="order-titles">
              <h3>Orders overview</h3>
              <h4>+30% this month</h4>
            </div>
            <div className="order-tag">
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
              <div className="notification">
                <div className="notification-icon">
                  <IoMdNotifications />
                </div>
                <div className="notification-titles">
                  <h3>$2400, Design changes</h3>
                  <h4>22 DEC 7:20 PM</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
