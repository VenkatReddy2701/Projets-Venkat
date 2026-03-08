import React from 'react'
import EmployeeSidebar from './EmployeeSidebar'
import { Outlet } from 'react-router-dom'


const EmployeeLayout = () => {
  return (
    <div className='d-flex'>
      <EmployeeSidebar/>
      <div className='col-12 col-sm-12 col-md-8 col-lg-8'>
        <Outlet/>
      </div>
    </div>
  )
}

export default EmployeeLayout
