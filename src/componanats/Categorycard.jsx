import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const Categorycard = ({news}) => {

    const {
      id,
    title,
    rating,
    total_view,
    author,
    thumbnail_url,
    details,
    tags,
    others,
  } = news;

    return (
        <div className="card card-compact w-full  bg-base-100 shadow-xl mb-4 ">
       <div className='flex justify-between p-3 bg-base-200'>
             <div className="flex items-center space-x-4 mt-4">
          <img src={author.img} alt={author.name} className="w-12 h-12 rounded-full" />
          <div>
            <p className="text-sm font-semibold">{author.name}</p>
            <p className="text-xs text-gray-500">{new Date(author.published_date).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex items-center mt-2">
          <div className="flex items-center space-x-1">
            <FaStar className="text-yellow-500" />
            <span>{rating.number}</span>
          </div>
          {rating.badge && (
            <span className="badge badge-info ml-2">{rating.badge}</span>
          )}
        </div>
       </div>
      <figure>
        <img src={thumbnail_url} alt="Thumbnail" className="w-full h-64 object-cover" />
      </figure>
      <div className="card-body p-6">
        <h2 className="card-title text-2xl font-bold">{title}</h2>
        
        
       
        <div className="mt-4  justify-between items-center">
          

       

        {/* Description */}
        <p className="text-gray-700 mt-4 text-sm">{details.substring(0, 200)}...</p>

        {/* Read More Button */}
        <div className="mt-4 flex justify-between">
          <Link to={`/newsdetails/${id}`} href="#" className="text-blue-500 hover:underline text-sm">Read More</Link>

           <div className="text-sm text-gray-500">{total_view} views</div>
        </div>
          
        
        </div>
      </div>
    </div>
  );
};
export default Categorycard;