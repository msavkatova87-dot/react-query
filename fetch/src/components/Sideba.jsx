import React from 'react'
import { Link } from 'react-router-dom'

const Sideba = () => {
  return (
    <div className=''>
        <ul className='py-12 p-24 sticky left-0 shadow-gray-600 shadow-2xl h-[100vh]'>
            <Link to={"/products"}>
            <li className='text-orange-600'>Product</li>
            </Link> 
            <Link to={"/create"}>
            <li className='text-orange-600'>Create</li>
            </Link>
            {/* <Link to={"/navbar"}>
            <li>Dark mode</li>
            </Link> */}
        </ul>
    </div>
  )
}

export default Sideba