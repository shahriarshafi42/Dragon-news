import React from 'react';
import swim from '../assets/swimming.png'
import classs from '../assets/class.png'
import play from '../assets/playground.png'

const Qzone = () => {
    return (
        <div className='bg-base-200 mt-10'>
            <h2 className='font-bold p-6'>Q-Zone</h2>
            <div className=' flex flex-col justify-center p-10 space-y-4'>
                <img src={swim} alt="" />
                <img src={classs} alt="" />
                <img src={play} alt="" />
            </div>
        </div>
    );
};

export default Qzone;