import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import Qzone from './Qzone';

const RightAside = () => {
    return (
        <div className='space-y-8'>
            <section><SocialLogin></SocialLogin></section>
            <section><FindUs></FindUs></section>
            <section><Qzone></Qzone></section>
        </div>
    );
};

export default RightAside;