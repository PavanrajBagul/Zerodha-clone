import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import Order2 from "./Order2";
import WatchList from "./WatchList";
import {GeneralContextProvider} from "./GeneralContext";    //alag component banate hai tab use karte hai jaise watchlist

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
           <WatchList />
      </GeneralContextProvider>
        
     
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path path="/order2" element={<Order2 />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
