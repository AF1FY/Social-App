import React, { useContext, useEffect, useState } from 'react'
import { authContext } from '../../Context/AuthContext'
import Post from '../../Components/Post/Post';
import PostSkeleton from '../../Components/PostSkeleton/PostSkeleton';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import PostForm from '../../Components/PostForm/PostForm';

const Home = () => {
  const { token, user } = useContext(authContext);
  const [isShown, setIsShown] = useState(false)
  function isHidden() {
    setIsShown(false)
  }
  function timeInMinutes(minutes) {
    return minutes * 60 * 1000
  }
  const { isLoading, data } = useQuery({
    queryKey: ['allPosts'],
    queryFn: () => getPosts(10, token),
    refetchOnMount: false,
    retry: 1,
    gsTime: timeInMinutes(10),
  });

  async function getPosts(limit, token) {
    return await axios.get(`https://linked-posts.routemisr.com/posts?limit=${limit}`, {
      headers: { token: token }
    })
  }
  return (
    <div className='bg-gray-200 dark:bg-inherit pt-10'>
      <section id='home' hidden={isShown}>
        <div id="add-post" className='duck rounded-xl p-6 bg-white dark:bg-slate-800'>
          <div>
            <input onClick={(e) => {
              setIsShown(true);
            }} disabled={isShown} className='p-3 rounded-2xl w-full input input-primary' id='post-content' type="text" placeholder={`What's on your mind, ${user?.name?.split(' ')[0]}`} />
          </div>

        </div>
        {/* Posts */}
        {isLoading ? (<><PostSkeleton /><PostSkeleton /></>) : (
          <div className='overflow-hidden'>
            {data?.data?.posts?.map((p, i) => <Post key={i} id={p.id} publisher={p.user} createdAt={p.createdAt} caption={p.body} image={p.image} comments={p.comments} isDisabled={isShown} />)}
          </div>
        )}
      </section>
        <PostForm isShown={isShown} isHidden={isHidden} />
    </div>
  )
}

export default Home