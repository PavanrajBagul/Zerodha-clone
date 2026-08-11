import React from 'react';
import {Link} from "react-router-dom";

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center'>
                <img src='images/homeHero.png' alt='Hero Image' className='mb-5'/>
                <h1 style={{fontSize:"2rem"}}>Invest in everything</h1>
                <p className='mb-5'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <Link to={"/signup"}><button className='p-3 fs-5'style={{backgroundColor:"blue",width:"20%", margin:"0 auto", color:"white",borderRadius:"5px"}}  >Sign up for free</button></Link>

            </div>

        </div>
     );
}

export default Hero;
<h1>Hero</h1>