import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
        <div className='text-white flex justify-center  py-5 text-2xl font-semibold gap-10'>
            <Link to='/product/men'>Men</Link>
            <Link to='/product/women'>Women</Link>
        </div>
     {/* <div className='flex justify-center items-center h-[60vh]'>
        <h1 className='text-6xl font-bold'>Product Page</h1>
    </div> */}

    <Outlet /> 
   </div>
  )
}

export default Product