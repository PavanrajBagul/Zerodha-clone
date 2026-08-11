import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Hero() {
    return ( 
       <>
       <div className='container border-bottom'>
        <div className='row'>
            <div className='col text-muted text-center mt-5 pt-5 mb-2 pb-5 '>
                <h3 className='mb-3'>Zerodha Products</h3>
                <h5 className='mb-3'>Sleek, modern, and intuitive trading platforms</h5>
                <p>Check out our <a style={{color:"#387ED1"}}>investment offerings<FontAwesomeIcon icon={faArrowRight} /></a> </p>
            </div>
        </div>
       </div>
       </>
     );
}

export default Hero;