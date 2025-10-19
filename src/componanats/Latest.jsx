import React from 'react';
import Marquee from 'react-fast-marquee';

const Latest = () => {
    return (
        <div className='flex items-center bg-base-200 p-3'>
           <button className='btn btn-secondary mx-2'>Latest</button>
           <Marquee speed={60} gradient={false} >   

           <p className='px-3 font-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis, reiciendis?</p>
           <p className='px-3 font-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis, reiciendis?</p>
           <p className='px-3 font-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis, reiciendis?</p>
           </Marquee>
        </div>
    );
};

export default Latest;