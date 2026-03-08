import React from 'react'
import { NavLink } from 'react-router-dom'

const Employee = () => {
  return (
    <div className='card shadow p-5 my-5 '>
      <h2>Welcome to Job Seeker </h2>
      <NavLink className='nav-link mx-auto' to='/employee/createjob'><button className='btn btn-primary' >Create a Job</button></NavLink>
    </div>
  )
}

export default Employee
