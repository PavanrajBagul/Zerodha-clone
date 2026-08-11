import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function Stats() {
    return ( 
        <div className='container p-5'>
            <div className='row'>
                <div className='col ml-8 p-5'>
                    <h3 className='mb-5'>Trust with confidence</h3>
                    <h5 className='mt-3 '>Customer-first always</h5>
                    <p className='text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                    <h5 className='mt-3'>No spam or gimmicks</h5>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.</p>

                    <h5 className='mt-3'>The Zerodha universe</h5>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                    <h5 className='mt-3'>Do better with money</h5>
                    <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money</p>

                   

                </div>
                <div className='col p-5'>
                    <img src='images/ecosystem.png'/>
                    <div>
                        <a className='mr-8'style={{textDecoration:"none"}} href=''>Explore our products <FontAwesomeIcon icon={faArrowRight} /></a>
                        <a href='' style={{textDecoration:"none"}}>Try Kite demo  <FontAwesomeIcon icon={faArrowRight} /></a>
                        
                    </div>
                    
                </div>
            </div>
        </div>
     );
}

export default Stats;