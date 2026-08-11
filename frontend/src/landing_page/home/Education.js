import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Education() {
    return (  
        <div className='container mt-5 '>
            <div className='row'>
                <div className='col'>
                    <img src='images/education.svg' style={{width:"70%"}}/>
                </div>
                <div className='col mt-5'>
                    <h3 className='mb-4 '>Free and open market education</h3>
                    <p className='text-muted'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a className='mb-3' style={{textDecoration:"none"}}>Versity<FontAwesomeIcon icon={faArrowRight} /></a>

                    <p className='mt-4 text-muted'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a className='mb-5' style={{textDecoration:"none"}}>TradingQ&A <FontAwesomeIcon icon={faArrowRight} /></a>
                </div>
            </div>

        </div>
    );
}

export default Education;