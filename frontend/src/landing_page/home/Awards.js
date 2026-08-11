import React from 'react';

function Awards() {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col'>
                    <img src='images/award2.png'/>
                </div>
                <div className='col mt-5 pt-5'>
                    <h1>Largest stock broker in india</h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in india daily bay trading and investing in:</p>
                    <div className='row mt-4'>
                        <div className='col '>
                            <ul>
                                <li><p>Futures and Options</p></li>
                                <li><p>commodity derivatives</p></li>
                                <li><p>Currency derivtives</p></li>
                            </ul>
                        </div>
                        <div className='col '>
                             <ul>
                                <li><p>Stocks & IPOs</p></li>
                                <li><p>Direct mutual funds</p></li>
                                <li><p>bonds and Govt. Securities</p></li>
                            </ul>
                        </div>
                        <img src='images/pressLogos.png' style={{width:"90%"}}/>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Awards;