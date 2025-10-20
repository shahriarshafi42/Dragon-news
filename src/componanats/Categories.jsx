import React, { use } from 'react';
import { NavLink } from 'react-router';

const categorypromise = fetch('../categories.json')
.then(res=> res.json())
const Categories = () => {
     const categories = use(categorypromise)
    // console.log(categories);
    
    return (
        <div>
            <h2 className='font-bold'> All Caterogy{categories.length}</h2>
          <div className='grid grid-cols-1 mt-3 gap-2'>
              {
                categories.map((category)=>(
                    <NavLink className={'btn border-0 bg-base-100 hover:bg-base-200 text-accent'} key={category.id}
                    to={`category/${category.id}`}
                    >{category.name}</NavLink>
                ))
            }
          </div>
        </div>
    );
};

export default Categories;