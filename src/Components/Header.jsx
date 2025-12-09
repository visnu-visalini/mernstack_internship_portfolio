import React from 'react'
import { Link } from 'react-router-dom' 

const Header = () => {
  return (
    <div>
        <header className='font-mono flex justify-around bg-amber-200'>
            <div className='py-5 text-5xl font bold text-emerald-800'>
                <h1><b>PortFolio</b></h1>
            </div>
            <ul className='py-5 flex justify-center gap-x-10 ' >
              <Link to='/'>
                <li className='transition duration-5s ease-in-out hover:text amber-600 text-3xl font bold text-emerald-800'><b>Home</b></li>
                </Link>
                <Link to='/about'>
                <li className='transition duration-5s ease-in-out hover:text amber-600 text-3xl font bold text-emerald-800'><b>About</b> </li>
                </Link>
                <Link to='/contact'>
                <li className='transition duration-5s ease-in-out hover:text amber-600 text-3xl font bold text-emerald-800'><b>Contact</b></li>
                </Link>
            </ul>
        </header>
    </div>
  )
}

export default Header