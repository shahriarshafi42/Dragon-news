import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { Authcontext } from '../providar/Authprovidar';

const Login = () => {
    const {signuser}= use(Authcontext)
    const loaction = useLocation()
    const navigate = useNavigate()
    // console.log(loaction);
    
    const hanndlesubmit =(e)=>{
        e.preventDefault()
        const email = e.target.email.value
        const password = e.target.password.value
        // console.log({email,password});
        signuser(email,password)
        .then(res=>{
            const user = res.user
            // console.log(user);
            navigate(`${location.sate? location.sate : '/'}`)
            
        })
        .catch(error=>{
            alert(error.message)
        })

        // console.log('btn click');
        
    }
    return (
       <div className=' flex justify-center pt-10'>
         <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h2 className='font-bold text-2xl text-center p-4  '>Login your account</h2>
        <form onSubmit={hanndlesubmit}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-neutral mt-4">Login</button>
          <p className='text-center p-3'>Dont’t Have An Account ? <Link className='text-secondary' to={'/auth/register'}>
          Register</Link></p>
        </fieldset>
        </form>
      </div>
    </div>
       </div>
    );
};

export default Login;