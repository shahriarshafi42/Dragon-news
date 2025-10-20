import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../componanats/Header';
import Latest from '../componanats/Latest';
import Navbar from '../componanats/Navbar';
import Leftaside from '../componanats/homelayout/leftaside';
import RightAside from '../componanats/homelayout/RightAside';
import Loading from '../componanats/Loading';

const Mainlayout = () => {
    const {state} =useNavigation()
    return (
        <div>
            <header>
                <Header></Header>
            </header>
            <section className='max-w-11/12 mx-auto  my-3'>
                <Latest></Latest>
            </section>
            <section className='max-w-11/12 mx-auto  my-3'>
                <Navbar></Navbar>
            </section>
            <main className='max-w-11/12 mx-auto  grid grid-cols-12 gap-5'>
               <section className='col-span-3 sticky top-10 h-fit'>
                <Leftaside></Leftaside>
               </section>
                <section className='main col-span-6 '>
                   {state=='loading'? <Loading></Loading>: <Outlet></Outlet>} 
                </section>
               <section className='col-span-3 sticky top-10 h-fit'>
                <RightAside></RightAside>
               </section>
            </main>

        </div>
    );
};

export default Mainlayout;