import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function RightSection({imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) {
    return ( 
        <div className='container mt-5 mb-5'>
            <div className='row mt-5 pt-5 mb-5 '>
                
                <div className='col pt-5 mt-5 ml-5'>
                    <h3>{productName}</h3>
                    <p style={{lineHeight: "1.8", }}>{productDescription}</p>
                    <div className='pt-5'>
                        
                        <a  href={learnMore} style={{color:"#387ED1", textDecoration:"none"}}>Learn More<FontAwesomeIcon icon={faArrowRight}/> </a>
                        
                    </div>
                      
                </div>

                <div className='col p-3 mr-5'>
                    <img  style={{width:"80%"}} src={imageURL}/>
                </div>
            </div>
        </div>
     );
}

export default RightSection;