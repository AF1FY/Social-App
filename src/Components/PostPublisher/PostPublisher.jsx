import { useContext, useState } from 'react'
import './Postpublisher.module.css'
import { authContext } from '../../Context/AuthContext'
import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast'
import axios from 'axios';
import PostUpdateForm from '../PostUpdateForm/PostUpdateForm';

const Postpublisher = ({ publisher, createdAt, postId, makeVisible }) => {
  const { user, token , updateCurrentPost } = useContext(authContext);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await axios.delete(`https://linked-posts.routemisr.com/posts/${postId}`, {
        headers: {
          token
        }
      })
    },
    onSuccess: () => {
      toast.success("Post has been deleted");
      queryClient.invalidateQueries({
        queryKey: ['userPosts', user._id]
      })
    },
    onError: (e) => {
      console.log(e);
      toast.error("Deletion Failed");
    }
  })

  return (
    <div id='post-header' className='container flex justify-between items-center text-black dark:text-white'>
      {/* Left side */}
      <div className='flex gap-4 items-center'>
        <div className="avatar overflow-auto rounded-full size-12">
          <img src={publisher?.photo /* publisher?.photo*/} />
        </div>
        {/* Contains name and time */}
        <div className='flex-col gap-1'>
          <h4 className='font-bold'>{publisher?.name}</h4>
          <span className='text-black/60 dark:text-gray-300'>{createdAt.substring(0, createdAt.lastIndexOf('-'))}</span>
        </div>
      </div>
      {/* Dropdown for post settings */}
      <div className="dropdown dropdown-left">
        <div tabIndex={0} role="button" className="btn btn-ghost flex items-center text-2xl p-2 hover:bg-gray-400/5"><i className="fa-solid fa-ellipsis"></i></div>
        <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm darl:bg-slate-700">
          <li className='hover:text-sky-600'>
            <a>Save Post <i className="fa-solid fa-bookmark"></i></a>
          </li>
          <li className='hover:text-sky-600'>
            <a>
              Report
              <i className="fa-solid fa-flag"></i>
            </a>
          </li>
          {user._id === publisher._id &&
            <>
              <li className='hover:text-red-400'>
                <button disabled={isPending} onClick={mutate} >Delete post <i className='fa-solid fa-trash-alt'></i> </button>
              </li>
              <li className='hover:text-warning'>
                <button onClick={async () => {
                  await axios.get(`https://linked-posts.routemisr.com/posts/${postId}`,{headers:{token}}).then(res => updateCurrentPost(res.data.post))
                  makeVisible(true);
                }}>Update post <i className='fa-solid fa-pen-alt'></i> </button>
              </li>
            </>
          }

        </ul>
      </div>
    </div>
  )
}

export default Postpublisher