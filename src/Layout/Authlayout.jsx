import React from 'react';
import Navbar from '../componanats/Navbar';
import { Outlet } from 'react-router';

const Authlayout = () => {
    return (
        <div className='bg-base-200  min-h-screen '>
            <header className='max-w-11/12 mx-auto '>
                <Navbar></Navbar>
            </header>
            <main className='max-w-11/12 mx-auto'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default Authlayout;