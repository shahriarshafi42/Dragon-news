import React, { use } from 'react';
import { NavLink } from 'react-router';
import userimg from '../assets/user.png'
import { Authcontext } from '../providar/Authprovidar';


const Navbar = () => {
    const{user, loogout}= use(Authcontext)

    const handdlelogout=()=>{
        // console.log('logout');
        loogout()
        .then(() => {
  // Sign-out successful.
  alert('Sign-out successful.')
}).catch((error) => {
  // An error happened.
  alert(error.massege)
});

        
    }
    return (
        <div className='flex justify-between py-10 '>
            <div className="emp">{user && user.email}</div>
            <div className="nav flex gap-4 text-accent">
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/About'}> About </NavLink>
                <NavLink to={'/Career'}>Career</NavLink>
            </div>
            <div className="login flex gap-5">
                <img className='w-10 rounded-full' src={`${user? user.photoURL: userimg}`} alt="" />
                {
                    user? <button onClick={handdlelogout} className='btn-primary bg-primary text-white  px-6 py-1'>logout</button> : <NavLink to={'/auth/login'}className=' btn-primary bg-primary text-white  px-6 py-1 '>Login</NavLink>
                }
                
            </div>
        </div>
    );
};

export default Navbar;