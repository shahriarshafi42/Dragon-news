import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const Sociallogin = () => {
    return (
        <div>
            <h2 className='font-bold mb-5'>Login With</h2>
            <div className='flex flex-col gap-4'>
                <button className='btn btn-primary btn-outline '>  <FcGoogle size={30} />Login with Google</button>
                <button className='btn btn-outline btn-secondary'> <FaGithub size={30} />Login with Github</button>
            </div>
        </div>
    );
};

export default Sociallogin;