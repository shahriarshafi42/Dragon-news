import React from 'react';
import { Navigate } from 'react-router';

const Home = () => {
    return (
        <Navigate to={'/category/5'}></Navigate>
    );
};

export default Home;