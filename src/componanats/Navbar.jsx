import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/user.png'
const Navbar = () => {
    return (
        <div className='flex justify-between my-10 '>
            <div className="emp"></div>
            <div className="nav flex gap-4 text-accent">
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/About'}> About </NavLink>
                <NavLink to={'/Career'}>Career</NavLink>
            </div>
            <div className="login flex gap-5">
                <img src={user} alt="" />
                <button className=' btn-primary bg-primary text-white  px-6 '>Login</button>
            </div>
        </div>
    );
};

export default Navbar;