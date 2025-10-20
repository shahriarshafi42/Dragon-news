import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { Authcontext } from '../providar/Authprovidar';

const Register = () => {
    const {creatuser, updateuser, setuser} =use(Authcontext)
    const navigate = useNavigate()
    const handdleregistar=(e)=>{
        e.preventDefault()
        // console.log('btn clicked');

        const name= e.target.name.value
        const photo= e.target.photo.value
        const email= e.target.email.value
        const password= e.target.password.value
        // console.log({name,photo,email,password});
        creatuser(email,password)
        .then(res=>{
            const user = res.user
            // console.log(user);
            updateuser({displayName: name,photoURL: photo })
            .then(()=>{
             setuser({...user,displayName: name,photoURL: photo}) 
             navigate('/')
            })
            .catch(error=>{
              console.log(error);
              setuser(user)
              
            })
            
            
        })
        .catch((error) => {
    
    const errorMessage = error.message;

    alert(errorMessage)
        
    })
}



    
    return (
        <div className=' flex justify-center pt-10'>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-2xl text-center p-4  '>Register your account</h2>
       <form onSubmit={handdleregistar} >
         <fieldset className="fieldset">
            {/* name */}
          <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="Name" required />
            {/* Photo */}
          <label className="label">Photo URL</label>
          <input type="text" name='photo' className="input" placeholder="photo" required />
            {/* email */}
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" required />
          {/* pass */}
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" required />
         
          <button type='submit' className="btn btn-neutral mt-4">Register</button>
          <p className='text-center p-3'>Already Have An Account ? <Link className='text-secondary' to={'/auth/login'}>
          Login</Link></p>
        </fieldset>
       </form>
      </div>
    </div>
       </div>
    );
};


export default Register;