import { useContext, useState } from 'react'
import './Post.module.css'
import { authContext } from '../../Context/AuthContext'
import Comment from '../Comment/Comment'
import { Link } from 'react-router-dom'
import axios from 'axios'
import * as z from "zod";
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import Postpublisher from '../PostPublisher/PostPublisher'



const Post = ({ inDetails, id, publisher, caption, image, comments, createdAt , isDisabled , isShown , makeVisible }) => {
  const { token } = useContext(authContext);
  const [commentsAdded, setCommentsAdded] = useState([])
  const queryClient = useQueryClient();
  const commentSchema = z.object({
    comment: z.string().min(1, "Comment can't be empty").max(30, "Comment can't be more than 30 characters")
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    mode: 'onSubmit',
    resolver: zodResolver(commentSchema)
  });

  async function addComment({ comment }) {
    const requestBody = {
      content: comment,
      post: id
    }
    await axios.post('https://linked-posts.routemisr.com/comments',
      requestBody,
      {
        headers: {
          token
        }
      }
    )
      .then(res => {
        console.log("Comment Success");
        console.log(res);
        toast.success('Comment has sent')
        setCommentsAdded([...commentsAdded, res.data.comments[0]]);
        console.log(res?.data?.comments[0]);
        reset();
      })
      .catch(e => {
        toast.error('Failed')
        console.log(e.message);
      })
  }

  const {mutate , isPending} = useMutation({
    mutationFn: addComment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['post' , id]
      })
    }
  })

  return (
    <div className='duck rounded-xl p-6 pb-0 dark:bg-slate-800 my-6 bg-white'>
      {/* Post publisher info */}
      <Postpublisher publisher={publisher} createdAt={createdAt} postId ={id} isShown={isShown} makeVisible={makeVisible} />
      {/* Post content */}
      <div id='post-caption' className="container my-4 py-0.5">
        <p className='prose ms-2 mb-4 font-semibold'>{caption}</p>
        {image && <img className='w-full my-2 rounded-md aspect-3/2 object-cover' src={image} />}
        {/* Comments section */}
        <div className='my-2 p-1'>
          {!inDetails ? <button className='text-sky-600 hover:text-sky-400 font-semibold dark:hover:text-white transition-colors duration-300'><Link to={`/postDetails/${id}`}>Show comments</Link></button> : 
            <>
            {comments?.map((c, i) => <Comment key={i} publisher={c.commentCreator} createdAt={c.createdAt} content={c.content} />)}
            </>
          }

          {/* Adding Comment */}
          <form id='comment-form' onSubmit={handleSubmit(mutate)} className='bg-gray-200 dark:bg-gray-900 p-4 my-4 rounded-md'>
            <div className='flex justify-between items-center'>
              <input disabled={isDisabled} id='comment' name='comment' placeholder='Your Comment...' className='input border-sky-600 rounded-md w-[90%] p-3 h-12'
                {...register('comment')}></input>
              <button disabled ={isPending || isDisabled} className='self-end w-[10%] rotate-x-6 rotate-45'><i className="fa-solid fa-paper-plane text-sky-600 text-2xl hover:text-shadow-lg hover:text-white transition-colors duration-300 cursor-pointer"></i></button>
            </div>
            {errors.comment && <div className='text-red-400 ms-1 mt-2'>{errors.comment.message}</div>}
          </form>
        </div>
      </div>
    </div>
  )
}

export default Post