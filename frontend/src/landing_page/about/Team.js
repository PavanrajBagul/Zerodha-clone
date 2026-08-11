import React from 'react';

function Team() {
    return ( 
       <>
       <div className='container mt-5 mb-5 pb-5'>
        <div className='row text-center mt-5 pt-5'>
            <div className='col'>
                <img src='/images/pavan.jpg' style={{ borderRadius:"50%", width:"60%",margin:"auto",fontSize:"1.2em"}}/>
                <h6 className='mt-3'>Pavanraj Bagul</h6>
                <p>Co-founder & CFO</p>
                <div class="dropdown">
                    <button class="dropdown-toggle" type="button" data-bs-toggle="dropdown" >
                        Bio
                    </button>
                    <ul class="dropdown-menu p-3">
                        <p>Bio 

                         Nikhil is an astute and experienced investor, and he heads financial planning at Zerodha. An avid reader, he always appreciates a good game of chess.</p>
                        
                    </ul>
                </div>
            </div>
            
            <div className='col'>
                <img src='/images/chandu.jpg'style={{ borderRadius:"50%", width:"60%", margin:"auto",}}/>
                <h6 className='mt-3'>Chandrakant</h6>
                <p>Director</p>
                <div class="dropdown">
                    <button class="dropdown-toggle" type="button" data-bs-toggle="dropdown" >
                        Bio
                    </button>
                    <ul class="dropdown-menu p-3">
                        <p>Bio 

                         Karthik "Guru" Rangappa single handledly wrote Varsity, Zerodha's massive educational program. He heads investor education initiatives at Zerodha and loves stock markets, classic rock, single malts, and photography.</p>
                        
                    </ul>
                </div>
            </div>

            <div className='col'>
                <img src='/images/kalpesh.jpg' style={{ borderRadius:"50%", width:"60%", margin:"auto"}}/>
                <h6 className='mt-3'>Kalpesh</h6>
                <p>Director Strategy</p>
                <div class="dropdown">
                    <button class="dropdown-toggle" type="button" data-bs-toggle="dropdown" >
                        Bio
                    </button>
                    <ul class="dropdown-menu p-3">
                        <p>Bio 

                         Austin is a successful self-made entrepreneur from Singapore. His area of specialty revolves around helping organisations including grow by optimizing revenue streams and creating growth strategies.</p>
                        
                    </ul>
                </div>
            </div>
            </div>
       </div>
       <br></br>
       <br></br>
       <br></br>
       <br></br>
       
       </>
     );
}

export default Team;