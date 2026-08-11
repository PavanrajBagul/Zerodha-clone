import React from 'react';
import {Link} from "react-router-dom";

function OpenAccount() {
    return (  
         <div className='container p-5'>
            <div className='row text-center'>
                
                <h1 style={{fontSize:"2rem"}}>Open a Zerodha account</h1>
                <p className='mb-5'>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to={"/signup"}><button className='p-3 fs-5'style={{backgroundColor:"blue",width:"20%", margin:"0 auto", color:"white",borderRadius:"5px"}} >Sign up for free</button></Link>

            </div>

        </div>
    );
}

export default OpenAccount;