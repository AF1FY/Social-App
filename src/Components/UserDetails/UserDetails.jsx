import React, { useContext } from 'react'
import './UserDetails.module.css'
import { authContext } from '../../Context/AuthContext'
import { Link } from 'react-router-dom';
import { signOut } from '../Navbar/Navbar';
const UserDetails = ({ makeVisible }) => {
  const { user, updateUser, updateToken } = useContext(authContext);

  return (
    <>
      <div className='duck bg-slate-800 rounded-md py-6 px-5 mt-4'>
        <div id='user-info' className='flex gap-2 items-center'>
          <div className=' overflow-hidden avatar size-20 rounded-full me-4 relative group'>
              <img src={user?.photo} className='w-full' />
              <button onClick={() => makeVisible(true)} title='update progile picture' className='opacity-0 group-hover:opacity-100 transition-all duration-200 absolute w-full h-full bg-gray-400/50 left-1/2 top-1/2 -translate-1/2'> <i className='fa-solid fa-pen-alt text-2xl text-gray-300'></i> </button>
            </div>

            <div className='flex flex-wrap flex-col items-start'>
              <h2 className='text-2xl'>{user?.name}</h2>
              <p className='cursor-pointer hover:text-sky-400 transition-colors duration-300'> {user?.email} </p>
              <button className='hover:text-warning cursor-pointer transition-colors duration-300' >Change password</button>
              <Link to={'/register'}
                onClick={() => signOut(updateUser, updateToken)} className='hover:text-red-400 transition-colors duration-300'>Sign out</Link>
            </div>
        </div>
      </div>
    </>
  )
}

export default UserDetails