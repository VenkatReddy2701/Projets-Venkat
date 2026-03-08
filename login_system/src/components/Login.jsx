import React from 'react'
import { Link } from 'react-router-dom'


const Login = () => {
  return (
    <div className="container p-3">
        <div className='card p-3 m-4 shadow border border-success'>
        <h2 className='fw-bold text-center text-uppercase text-danger'>Login :)</h2>
        <form action="">
            <label htmlFor="email" className='form-label fw-bold'>Email</label>
            <input 
            type="email" 
            className='form-control mb-2'
            placeholder='enter ur email'
            value={''}
            onChange={''} />
            <label htmlFor="password" className='form-label fw-bold'>Password</label>
            <input 
            type="password" 
            className='form-control mb-2'
            placeholder='enter ur password'
            value={''}
            onChange={''} />
            <button className='btn btn-success my-2 btn-lg d-block mx-auto'>Login</button>
            <p className='text-center p-3'>If u don't have an Account?<Link to=''> click here to  register</Link></p>
        </form>
      
    </div>
    </div>
  )
}

export default Login
