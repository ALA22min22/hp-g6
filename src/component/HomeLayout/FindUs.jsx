import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <h3 className='font-bold mb-4'>Find Us On</h3>
            <div className="join join-vertical w-full">
                <button className="btn join-item justify-start bg-base-100"> <FaFacebook></FaFacebook> Facebook</button>
                <button className="btn join-item justify-start bg-base-100"> <FaTwitter></FaTwitter> Twitter</button>
                <button className="btn join-item justify-start bg-base-100"> <FaInstagram></FaInstagram> Instagram</button>
            </div>
        </div>
    );
};

export default FindUs;