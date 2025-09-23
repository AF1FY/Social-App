import React, { useContext, useEffect, useState } from 'react'
import './Profile.module.css'
import UserDetails from '../../Components/UserDetails/UserDetails'
import axios from 'axios'
import { authContext } from '../../Context/AuthContext'
import { useQuery } from '@tanstack/react-query'
import PostSkeleton from '../../Components/PostSkeleton/PostSkeleton'
import Post from '../../Components/Post/Post'
import ProfileImageForm from '../../Components/ProfileImageForm/ProfileImageForm'
import PostUpdateForm from '../../Components/PostUpdateForm/PostUpdateForm'

const Profile = () => {
  const { token, user } = useContext(authContext);
  const [isShown, setIsShown] = useState(false)
  const [isUpdateFormShown, setIsUpdateFormShown] = useState(false)

  function makeVisible(x) {
    setIsShown(x)
  }

  function showUpdateForm(x) {
    setIsUpdateFormShown(x)
  }
  // <PostUpdateForm isShown={isShown} makeVisible={makeVisible} />

  async function getUserPosts(token, limit) {
    return await axios.get(`https://linked-posts.routemisr.com/users/${user?._id}/posts?limit=${limit}`, {
      headers: {
        token
      }
    }).then(res => res.data)
  }

  const { isLoading, data } = useQuery({
    queryKey: ['userPosts', user._id],
    queryFn: () => getUserPosts(token, 10),
  });

  return (
    <section id='profile' className='pt-10'>
      {isShown ? <ProfileImageForm isShown={isShown} makeVisible={makeVisible} /> : isUpdateFormShown ? <PostUpdateForm isShown={isUpdateFormShown} makeVisible={showUpdateForm} /> :
        <div>
          <UserDetails isShown={isShown} makeVisible={makeVisible} />
          {isLoading ? <PostSkeleton /> : data?.posts.map((p, i) => <Post key={i} id={p.id} publisher={p.user} createdAt={p.createdAt} caption={p.body} image={p.image} comments={p.comments} isShown={isUpdateFormShown} makeVisible={showUpdateForm} />)}
        </div>}
    </section>

  )
}

export default Profile