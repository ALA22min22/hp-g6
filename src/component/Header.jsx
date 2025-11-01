import React from 'react';
import logo from '../../src/assets/logo.png'
import { format } from 'date-fns';

const Header = () => {

    return (
        <div className='flex justify-center flex-col items-center mt-5'>
            <img src={logo} alt="" />
            <p className='mt-3 text-accent'>Journalism Without Fear or Favour</p>
          
            <p className='mt-3 font-semibold text-accent'>{format(new Date(), 'EEEE , MMMM MM , yyyy')}</p>
        </div>
    );
};

export default Header;