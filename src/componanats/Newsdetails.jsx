import React, { useEffect, useLayoutEffect, useState } from 'react';
import Header from './Header';
import RightAside from './homelayout/RightAside';
import Newscard from '../Newscard';
import { useLoaderData, useParams } from 'react-router';

const Newsdetails = () => {
    const data = useLoaderData()
    const{id}= useParams()
    // console.log(data, id);
    const [news, setnews]=useState({})

    useEffect(()=>{
        const newsdetails = data.find(news=>news.id==id)
        setnews(newsdetails)
    },[data, id])
    
    return (
        <div>
            <header className=''>
                <Header></Header>
            </header>
            <main className=' max-w-11/12 mx-auto grid grid-cols-12 gap-5 py-6'>
            <section className='col-span-9 '>
            <h2 className=' font-bold py-4'>Dragon news</h2>
             <Newscard news={news}></Newscard>   
            </section>
            <aside className='col-span-3'>
             <RightAside></RightAside>
            </aside>

            </main>
        </div>
    );
};

export default Newsdetails;