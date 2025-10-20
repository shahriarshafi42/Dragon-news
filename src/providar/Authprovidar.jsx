import React, { createContext, useEffect, useState, } from 'react';
import { app } from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";

export const Authcontext = createContext()
const auth = getAuth(app);


const Authprovidar = ({children}) => {
    const [loading, setloading]= useState(true)
  
  
    const creatuser =(email,password)=>{
      
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const signuser = (email,password)=>{
       
        return signInWithEmailAndPassword(auth,email,password)
    }
    const updateuser = (updatedata)=>{
        return updateProfile(auth.currentUser, updatedata)
    }


    const loogout =()=>{
        return signOut(auth)
    }

    useEffect(()=>{
        
       const unsiscribe = onAuthStateChanged(auth, (currentuser)=>{
            setuser(currentuser)
           setloading(false)
        })
        return ()=>{
            unsiscribe();
        }
    },[])
    const [user, setuser]= useState(null)
    // console.log(user);
    const authdata = {
        user,
        setuser,
        creatuser,
        loogout,
        signuser,
        loading,
        setloading,
        updateuser,
    }
    return <Authcontext value={authdata}>{children}</Authcontext>
};

export default Authprovidar;