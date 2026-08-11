import React, { useState, useEffect } from "react";
import axios from "axios";

function Order2 () {
    const [allOrders, setAllOrders] =useState([]); //related to holdingModel in this install package axios it help to connect api
    
      useEffect(() =>{
        axios.get("http://localhost:3002/allOrders").then((res) =>{
          setAllOrders(res.data);
        })
    
      },[]);
    return ( 
        <div>
            <h3 style={{color:"#0b0b0b70"}}>Your Order's({allOrders.length})</h3>
            <div className='order-table m-5'>
                <table>
                    <tr>
                    <th>Name</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Mode</th>
                    </tr>

                    {allOrders.map((stock,index) => {
                        const curValue = stock.price * stock.qty;
                        const isProfit = curValue - stock.avg * stock.qty >= 0.0;
                        const profClass = isProfit ? "profit": "loss";
                        const dayClass = stock.loss ? "loss": "profit";

                        return(
                        <tr key={index} className="">
                            <td>{stock.name}</td>
                            <td>{stock.qty}.</td>
                            <td>{stock.price}.</td>
                            <td>{stock.mode}</td>
                            
                    </tr>

            )

          })};

                    
                </table>
            </div>    
        </div>
     );
}

export default Order2;