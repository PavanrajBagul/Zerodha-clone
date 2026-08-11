import React from 'react';

function Hero() {
    return ( 
        <>
        <div className='container mb-5'>
            <div className=' mt-5 pt-5 mb-5 pb-5 text-center'>
                <h3>Charges</h3>
                <h5 className='text-muted'>List of all charges and taxes</h5>
            </div>
            
            <div className='row text-center'>
                <div className='col '>
                    <img style={{margin:"auto" , width:"60%"}} src='images/pricing0.svg'/>
                    <h3 className='mt-4'>Free equity delivery</h3>
                    <p className='text-muted mt-4'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className='col'>
                    <img style={{margin:"auto" , width:"60%"}} src='images/intradayTrades.svg'/>
                    <h3 className='mt-4'>Intraday and F&O trades</h3>
                    <p className='text-muted mt-4'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className='col'>
                    <img style={{margin:"auto" , width:"60%"}} src='images/pricing0.svg'/>
                    <h3 className='mt-4'>Free direct MF</h3>
                    <p className='text-muted mt-4'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
        </>
     );
}

export default Hero;