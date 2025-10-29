import React from 'react'
import { Link, Links } from 'react-router-dom'

const Nav = () => {
  return (
    <>
     <nav className='py-4 bg-black'>
        <div className="w-10/12 mx-auto">
          <div className="flex items-center justify-between">
            <div className="">
                <h2 className='font-bold text-[40px] text-white'>LOGO</h2>
            </div>
            <div >
                <ul className="flex items-center gap-x-8">
                    <li className='text-[16px] text-white font-bold cursor-pointer'>
                        <Link to='/'>Home</Link>
                    </li >
                    <li className='text-[16px] text-white font-bold cursor-pointer'>
                        <Link to='/about'>About</Link>
                    </li >
                    <li className='text-[16px] text-white font-bold cursor-pointer'>
                        <a>Service</a>
                    </li >
                </ul>
            </div>
          </div>
        </div>
     </nav>
    </>
  )
}

export default Nav