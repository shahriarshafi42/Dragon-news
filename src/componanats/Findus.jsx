import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Findus = () => {
    return (
        <div>
            <h2 className='font-bold my-10'>Find Us On</h2>
            <div className="w-full max-w-sm mx-auto bg-white shadow-lg rounded-lg p-4">
      <div className="flex flex-col space-y-3">
        {/* Facebook Button */}
        <button className="flex items-center justify-start space-x-3 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200">
          <FaFacebook className="text-xl" />
          <span className="text-lg">Facebook</span>
        </button>
        
        {/* Twitter Button */}
        <button className="flex items-center justify-start space-x-3 py-2 px-4 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition duration-200">
          <FaTwitter className="text-xl" />
          <span className="text-lg">Twitter</span>
        </button>

        {/* Instagram Button */}
        <button className="flex items-center justify-start space-x-3 py-2 px-4 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition duration-200">
          <FaInstagram className="text-xl" />
          <span className="text-lg">Instagram</span>
        </button>
      </div>
    </div>
        </div>
    );
};

export default Findus;