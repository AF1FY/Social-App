import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { authContext } from '../../Context/AuthContext'

export function signOut(updateUser, updateToken) {
  toast.success('Signed out Successfully');
  localStorage.setItem('token', '');
  updateUser(null);
  updateToken(null);
}
const Navbar = () => {
  const { user, updateUser, updateToken } = useContext(authContext);
  return (
    <div className='shadow-lg dark:bg-slate-800'>
      <div className="navbar container">
        <div className="flex-1">
          <Link to={''} className="btn btn-ghost text-xl font-bold text-sky-600">Linked Post</Link>
        </div>
        <div className="flex gap-2 items-center">
          <ul className='flex gap-4 me-4 items-center'>
            {(user?.name) ? (
              <>
                <li className='me-3 font-semibold text-sky-600'>Hello, {user?.name.split(' ')[0].toUpperCase()}</li>
                {/* Dropdown */}
                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                      <img
                        src={user?.photo} />
                    </div>
                  </div>
                  <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li>
                      <Link to={'/profile'} className="justify-between hover:text-sky-600">Profile</Link>
                    </li>
                    <li>
                      <Link to={'/register'}
                        onClick={() => signOut(updateUser , updateToken)} className='hover:text-red-400 transition-colors duration-300'>Sign out</Link>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <>
                <li className='hover:text-blue-300 transition-all duration-300'><Link to={'/register'} >Register</Link></li>
                <li className='hover:text-blue-300 transition-all duration-300'><Link to={'/login'}>Login</Link></li>
              </>
            )}
          </ul>

        </div>
      </div>
    </div>
  )
}

export default Navbar