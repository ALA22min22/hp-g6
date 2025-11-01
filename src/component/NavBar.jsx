import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'

const NavBar = () => {
    return (
        <div className='flex justify-between items-center'>

           <div className=""></div>

           <div className="middle flex gap-4 text-accent">
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/about'}>About</NavLink>
            <NavLink to={'/career'}>Career</NavLink>
           </div>

           <div className="right flex gap-2 items-center">
            <img src={user} alt="" />
                <button className='btn btn-primary px-6'>Log-In</button>
           </div>
           
        </div>
    );
};

export default NavBar;