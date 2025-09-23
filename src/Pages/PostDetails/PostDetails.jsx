import React, { useContext } from 'react'
import './PostDetails.module.css'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { authContext } from '../../Context/AuthContext';
import Post from '../../Components/Post/Post';
import { useQuery } from '@tanstack/react-query';
import PostSkeleton from '../../Components/PostSkeleton/PostSkeleton';
const PostDetails = () => {
  const {id} = useParams();
  const {token} = useContext(authContext);
  async function getPost(id) {
    return await axios.get(`https://linked-posts.routemisr.com/posts/${id}`,{
      headers: {
        token: token
      }
    })
  }
  const { isLoading, error, data, isFetching, isSuccess } = useQuery({
    queryKey: ['post' , id],
    queryFn: () =>  getPost(id)
  });
  return (
    <>
      {isLoading ? <PostSkeleton/> : <Post inDetails={true} id={data?.data.post.id} publisher={data?.data.post.user} createdAt={data?.data.post.createdAt} caption={data?.data.post.body} image={data?.data.post.image} comments={data?.data.post.comments} />}
    </>
  )
}

export default PostDetails