import React from 'react'
import { NavLink } from 'react-router-dom'

const EmployeeSidebar = () => {
  return (
    <div className='sidebar shadow bg-light col-md-3 col-lg-3' style={{position:'sticky',top:'0', height:'100vh',overflow:'auto'}}>
     <NavLink className='nav-link' to='/employee/employeeprofile'> <div className='d-flex'>
      <img src="/src/assets/pic4.webp" alt="" width={'130px'}/>
      <p className='mt-3'><b>Deepika</b></p>
      </div></NavLink>
      <div className='text-center mt-4'>
      <NavLink className='nav-link' to='/employee/postedjob'><button className='btn btn-primary mb-3 w-50'>Posted Jobs</button><br /></NavLink>
      <NavLink className='nav-link' to='/employee/createjob'><button className='btn btn-primary mb-3 w-50'>Create a Job</button><br /></NavLink>
      <button className='btn btn-primary mb-3 w-50'>Settings</button><br />
      <button className='btn btn-primary mb-3 w-50'>Logout</button>
      </div>
    </div>
  )
}

export default EmployeeSidebar
