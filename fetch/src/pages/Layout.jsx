import React from 'react'
import Sideba from '../components/Sideba'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex'>
        <Sideba />
        <Outlet />
    </div>
  )
}

export default Layout