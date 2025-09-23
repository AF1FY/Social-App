import React, { useContext, useEffect, useState } from 'react'
import './PostUpdateForm.module.css'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from "zod";
import axios from 'axios';
import { authContext } from '../../Context/AuthContext';
import toast from 'react-hot-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';


const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];

const PostUpdateForm = ({ isShown, makeVisible }) => {
  const [imagePreview, setImagePreview] = useState(null);
  const { token, currentPost, user } = useContext(authContext);
  const queryClient = useQueryClient();
  const postSchema = z.object({
    caption: z.string().max(120, "Caption can't be more than 120 characters"),
    image: z
      .instanceof(FileList)
      .refine(
        (files) => files.length == 0 || files?.[0]?.size <= MAX_FILE_SIZE,
        `Max file size is 5MB.`
      )
      .refine(
        (files) => files.length == 0 || ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
        ".jpg, .jpeg and .png files are accepted."
      )
  }).refine((data) => data.image?.length > 0 || data.caption?.length > 0, {
    message: "You can't post without caption and image",
    path: ['image']
  })

  const { register, handleSubmit, formState: { errors }, watch, resetField } = useForm({
    mode: 'onSubmit',
    defaultValues: {
      caption: currentPost.body,
    },
    resolver: zodResolver(postSchema)
  });

  const imageFile = watch('image');

  useEffect(() => {
    if (currentPost.image) {
      setImagePreview(currentPost.image);
    }
  }, [])
  useEffect(() => {
    if (imageFile && imageFile.length > 0) {
      const file = imageFile[0];
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      return () => {
        URL.revokeObjectURL(previewUrl);
      };
    }
  }, [imageFile]);

  const handleClearImage = () => {
    resetField('image');
    setImagePreview(null);
  };

  async function updatePost(post) {
    const formData = new FormData();
    if (post.caption.length > 0)
      formData.set('body', post.caption);
    if (post.image.length > 0)
      formData.set('image', post.image[0]);

    await axios.put(`https://linked-posts.routemisr.com/posts/${currentPost?._id}`, formData, {
      headers: {
        token,
      }
    }).then(res => {
      toast.success("Post updated successfully")
      console.log(res);
      makeVisible();
    }).catch(e => {
      toast.error("Failed")
      console.log(e);
    })
  }

  const { mutate, isPending } = useMutation({
    mutationFn: updatePost,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['userPosts', user._id]
      })
    }
  })

  return (
    <div id='post-lightbox' hidden={!isShown} className="absolute z-10  bg-transparent w-full h-[80vh] flex justify-center items-center">
      <div className="duck rounded-xl bg-white dark:bg-slate-800">
        <div id='post-form-header' className='flex justify-between p-4'>
          <h2 className='font-semibold text-2xl text-sky-600'>Updating Post</h2>
          <button disabled={isPending} onClick={() => { makeVisible(false) }} className='cursor-pointer'> <i className='fa-solid fa-close text-black font-bold text-xl'></i> </button>
        </div>
        <form onSubmit={handleSubmit(mutate)}>
          {/* Form Inputs */}
          <div id='form-inputs' className='border-y-2 border-gray-400 dark:border-slate-900 px-4 py-4'>
            <textarea id='caption' name='caption' placeholder='Your caption...' className='textarea border-sky-600 rounded-md w-full p-3 h-24 min-h-24 max-h-42 mb-4'
              {...register('caption')}></textarea>
            {/* Image Input */}
            {errors.caption && <div className='text-red-400 ms-1'>{errors.caption.message}</div>}

            {(imagePreview && !errors.image) ? (
              <div className="relative">
                <img src={imagePreview} alt="Image Preview" className="w-full h-64 object-cover rounded-lg" />
                <button
                  hidden={isPending}
                  type="button"
                  onClick={handleClearImage}
                  className="bg-red-600 cursor-pointer absolute top-2 right-2 text-white rounded-full p-2 leading-none hover:bg-red-700"
                  aria-label="Remove image"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center w-full">
                <label htmlFor="image" className="flex flex-col items-center justify-center w-full h-64 border-2 border-sky-600 border-dashed rounded-lg cursor-pointer bg-inherit hover:bg-gray-100 dark:hover:bg-gray-900">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                    </svg>
                    <p className="mb-2 ..."><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs ...">SVG, PNG, JPG ...</p>
                  </div>
                  <input id="image" type="file" className="hidden"
                    {...register('image')} />
                </label>
              </div>
            )}

            {errors.image && <div className='text-red-400 ms-1 mt-2'>{errors.image.message}</div>}
          </div>
          <div className='p-4'>
            <button disabled={isPending} type='submit' className='btn rounded-xl text-xl bg-sky-600 text-white hover:bg-sky-700 me-4'> {isPending ? (<i className="loading loading-spinner bg-sky-600"></i>) : "Update"} </button>
            <button hidden={isPending} onClick={() => { makeVisible(false) }} type='button' className='btn rounded-xl text-xl dark:bg-slate-900 hover:text-red-400'>Close</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostUpdateForm