import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function NavigationBar() {
  return (
    <nav className='w-full h-20 bg-red-900 flex flex-row justify-between items-center px-8 md:px-20 text-white shadow-lg'>
        <div>
          <h1 className='font-bold text-md md:text-2xl'>Catalog Site</h1>
        </div>
        <div className='flex gap-8 text-sm md:text-lg'>
          <NavLink to="/" className={({isActive}) => isActive ? 'font-bold' : ''}>محصولات</NavLink>
          <NavLink to="/aboutus" className={({isActive}) => isActive ? 'font-bold' : ''}>درباره ما</NavLink>
        </div>
    </nav>
  )
}
