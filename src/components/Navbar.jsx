import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="nav flex items-center justify-between px-20 py-8 bg-blue-400">
            <h2 className='text-3xl font-semibold'>Ankit</h2>
            <div className='flex items-center gap-14 text-xl'>
              <Link to='/'>Home</Link>
              <Link to='/about'>About</Link>
              <Link to='/product'>Product</Link>
              <Link to='/courses'>Courses</Link>
            </div>
          </div>
  )
}

export default Navbar