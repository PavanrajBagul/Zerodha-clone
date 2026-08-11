import React from 'react';

function Hero() {
    return ( 
        <>
         <div className='container'>
            <div className='row '>
                <div className='col text-center text-muted mt-5 pt-5'>
                    <h4 className='mb-5'>We pioneered the discount broking model in India.<br/>
                        Now, we are breaking ground with our technology.</h4>
                </div>
            </div>
            <div className='row mt-5 p-5 border-top fs-6' style={{lineHeight: "1.8", fontSize:"1.2em"}}>
                <div className='col ml-5 p-5'>
                    <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>

                    <p>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>

                    <p>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
                </div>
                <div className='col me-5 p-5'>
                    <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.</p>

                    <p><a style={{color:"#387ED1"}}>Rainmatter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>

                    <p>And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.</p>
                </div>
            </div>
            <div className='row border-top'>
                <h4 className='text-center text-muted mt-4'>People</h4>
                <div className='col pt-5 mt-5 text-center'>
                    <img src='/images/nithinKamath.jpg' style={{borderRadius:"100%", width:"50%", marginLeft:"230px" }}/>
                    <p style={{lineHeight: "1.8", fontSize:"1.2em",marginLeft:"150px",marginTop:"10px" }}>Nithin Kamath</p>
                    <p  style={{marginLeft:"150px" }}>Founder, CEO</p>
                </div>
                <div className='col mt-5 p-5 fs-6' style={{lineHeight: "1.8", }}>
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>

                    <p>Playing basketball is his zen.</p>

                    <p>Connect on <a style={{color:"#387ED1"}}>Homepage</a> / <a style={{color:"#387ED1"}}>TradingQnA</a> /<a style={{color:"#387ED1"}}>Twitter</a> </p>



                </div>
            </div>
        </div>
        </>
     );
}

export default Hero;