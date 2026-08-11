import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function LeftSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
        <div className='container mt-5'>
            <div className='row mt-5 pt-5 '>
                <div className='col p-3'>
                    <img  style={{width:"80%"}} src={imageURL}/>
                </div>
                <div className='col '>
                    <h3>{productName}</h3>
                    <p style={{lineHeight: "1.8", }}>{productDescription}</p>
                    <div>
                        <a  href={tryDemo} style={{color:"#387ED1", marginRight:"50px", textDecoration:"none"}}>Try Demo<FontAwesomeIcon icon={faArrowRight}/> </a>
                        <a  href={learnMore} style={{color:"#387ED1", textDecoration:"none"}}>Learn More<FontAwesomeIcon icon={faArrowRight}/> </a>
                        
                    </div>
                    <div className='row'>
                        <div className='col mt-3'>
                            <a href={googlePlay}><img src="images/googlePlayBadge.svg"/></a>
                        </div>
                        <div className='col mt-3' style={{marginRight:"350px"}}>
                            <a href={appStore}><img src="images/appStoreBadge.svg"/></a>
                        </div>
                        
                        
                         
                        
                    </div>
                
                    
                </div>
            </div>
        </div>
     );
}

export default LeftSection;