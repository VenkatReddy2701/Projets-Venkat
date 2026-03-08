import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'


const Layout = () => {
  return (
    <div className='d-flex'>
    <Sidebar/>  
    <div className='mx-auto'>
        <Outlet/>
    </div>
    </div>
  )
}

export default Layout
