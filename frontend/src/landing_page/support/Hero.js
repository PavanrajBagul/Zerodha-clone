import React from 'react';

function Hero() {
    return (  
        <div className='container-fluid container-support' style={{backgroundColor:"#0856f3"}}>
            <div className='row ms-5 '>
                <div className='col ps-5 pt-5 '>
                    <h5>Support Portal</h5>
                </div>
                <div className='col text-right p-5 pt-5'>
                    <a>Track Ticket</a>
                </div>
            </div>

            <div className='row pb-5 ms-5'>
                <div className='col-8 ps-5  '>
                    <h4>Search for an answer or browse help topics to create a ticket</h4>
                    <input className='p-3 mb-3 mt-3' style={{width:"30rem", height:"50px" , borderRadius:"3px"}} placeholder='Eg. how do i activate F&O, why is my order getting rejected..'/><br/>

                    <a style={{color:"white" , marginLeft:"10px" }} href=''>Track account opening</a>
                    <a style={{color:"white", marginLeft:"10px" }} href=''>Track Segment Activation</a>
                    <a style={{color:"white", marginLeft:"10px"  }} href=''>Intraday margin</a>
                    <a style={{color:"white", marginLeft:"10px"  }} href=''>Kite user manual</a>
                </div>
                <div className='col-4  '>
                    <h4>Featured</h4>
                    
                    <a>1.Current Takeover and Delisting - january-2025</a><br/>
                    <a>2.Latest intraday leverage - MIS & CO</a>
                </div>
            </div>
        </div>
    );
}

export default Hero;