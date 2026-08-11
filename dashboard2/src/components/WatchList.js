import React, { useState, useContext } from "react";
import {Tooltip, Grow, Button} from "@mui/material"; //component in material ui
import GeneralContext from "./GeneralContext";
import DoughnoutChart from "./DoughnoutChart";
import { watchlist } from "../data/data"; 
import {BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz} from "@mui/icons-material"; //upArrow and downarrow from material ui

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {

  //for doughnout Chart

    const data ={
      labels,
    
    datasets: [
      {
        label: 'Price',
        data:watchlist.map((stock) => stock.price),
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
          'rgba(255, 206, 86, 0.5)',
          'rgba(75, 192, 192, 0.5)',
          'rgba(153, 102, 255, 0.5)',
          'rgba(255, 159, 64, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 2)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)',
        ],
        borderWidth: 1,
      },
    ]
  }
  
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input style={{width: "80%",
                  height: "20%",
                  border: "none",
                  padding: "15px 20px",
                  color: "rgb(241, 241, 241)"}}
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search  "
        />
        <span className="counts "> {watchlist.length} / 50</span>
        
      </div>

      <ul className="list ">
        {watchlist.map((stock, index) =>{
          return <WatchListItem stock={stock} key={index}/>
        })}
        
      </ul>

      <DoughnoutChart data={data}/>

  
    </div>
  );
};

export default WatchList;

const WatchListItem =({stock}) =>{
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  const handleMouseEnter = (e) =>{
    setShowWatchListActions(true);
  };
  const handleMouseLeave = (e) =>{
    setShowWatchListActions(false);
  };
  return(
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
    <div className="item">
        <p className={stock.isDown ? "down":"up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent"> {stock.percent}</span>
          {stock.isDown ?(
            <KeyboardArrowDown className="down"/>
          ): <KeyboardArrowUp className="up"/>}
          <span className="percent"> {stock.price}</span>
        </div>
      
    </div>
    {showWatchListActions && <WatchListAction uid={stock.name}/>}       
    </li>
    //showWatchListActions true hoaga tabhi aageki cond run karegi
  )
}

const WatchListAction = ({uid}) =>{
  const generalContext = useContext(GeneralContext);

   const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  return(
    <span className="sellBuy">
      <span>
        <Tooltip
        title="Buy (B)" placement="top" arrow TransitionComponent={Grow}  onClick={handleBuyClick} > <Button  className="buy" style={{backgroundColor:"#4184f3", color:"white", height:"25px", border:"#4184f3"}} >Buy</Button>
        </Tooltip>
        <Tooltip
        title="Sell (B)" placement="top" arrow TransitionComponent={Grow} > <Button className="sell" style={{backgroundColor:"#ff5722", color:"white", height:"25px", border:"#ff5722"}}>Sell</Button>
        </Tooltip>
        <Tooltip
        title="Analytics (B)" placement="top" arrow TransitionComponent={Grow} > <Button className="action"> <BarChartOutlined className="icon"/></Button> 
        </Tooltip>
        <Tooltip
        title="More" placement="top" arrow TransitionComponent={Grow} > <Button className="action"> <MoreHoriz className="icon"/></Button> 
        </Tooltip>
      </span>
    </span>
    
  );
}