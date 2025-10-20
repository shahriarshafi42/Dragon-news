import React, { use } from 'react';
import { Authcontext } from './Authprovidar';
import { Navigate, useLocation } from 'react-router';
import Loading from '../componanats/Loading';


const PrivateRoute = ({children}) => {
    const location = useLocation()
    // console.log(location);
    
    const {user, loading}= use(Authcontext)
 
    if (loading) {
        return <Loading></Loading>
    } 

    if (user && user.email) {
                return children
            }
   return <Navigate state={location.pathname} to={'/auth/login'}> </Navigate>
};

export default PrivateRoute;