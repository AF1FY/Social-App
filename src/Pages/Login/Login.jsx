import { useContext, useState } from 'react';
import { ShineButton } from '../../Components/Buttons/ShineButton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from "zod";
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { authContext } from '../../Context/AuthContext';
import { useQuery } from '@tanstack/react-query';

export async function getUserData(token , updateUser) {
  await axios.get('https://linked-posts.routemisr.com/users/profile-data', {
    headers: {
      token: token
    }
  }).then((response) => updateUser(response.data.user))
}

const Login = () => {
  //* Getting data from context
  const { updateToken, updateUser , token } = useContext(authContext);
  //* Login's states
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  const userSchema = z.object({
    email: z.email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be atleast 6 characters")
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Invalid password"),
  })

  const { register, handleSubmit, formState: { errors } } = useForm({
    mode: 'onTouched',
    resolver: zodResolver(userSchema)
  });



  const {data} = useQuery({
    queryKey: ['user', token],
    queryFn: () => getUserData(token, updateUser),
  });
  if(data)
    updateUser(data)
  const login = async (user) => {
    setErrorMessage(null);
    setIsLoading(true);
    await axios.post('https://linked-posts.routemisr.com/users/signin', user)
      .then(async (data) => {
        toast.success('Successfully Logged in')
        updateToken(data.data.token);
        localStorage.setItem('token', data.data.token)
        getUserData(data.data.token, updateUser)
        setIsLoading(false);
        navigate('/')
      }).catch((e) => {
        setErrorMessage(e.response.data.error)
        setIsLoading(false);
      })
  }



  return (
    <div className="h-[80vh] flex items-center">
      <section className='duck'>
      <h2 className='text-center text-sky-600 text-5xl font-bold my-10'>Linked Posts</h2>
      <form onSubmit={handleSubmit(login)} id="register-form" className='p-5 bg-slate-700/10 rounded-xl shadow-lg shadow-black-500'>
        <h3 className='text-3xl text-sky-600 my-3 font-bold'>Login</h3>

        <input id='email' name='email' type="email" placeholder="Email" className="input input-lg w-full my-3 rounded-xl border-2"
          {...register('email')} />
        {errors.email && <span className='text-red-400 ms-1'>{errors.email.message}</span>}

        <input id='password' name='password' type="password" placeholder="Password" className="input input-lg w-full my-3 rounded-xl border-2"
          {...register('password')} />
        {errors.password && <span className='text-red-400 ms-1'>{errors.password.message}</span>}

        {errorMessage && <span className='text-red-400 ms-1'>{errorMessage}</span>}
        <ShineButton
          label={isLoading ? (<span className="loading loading-spinner text-accent"></span>) : "Login"}
          size="md"
          bgColor="linear-gradient(325deg, hsl(241, 59%, 56%) 0%, hsl(240 30% 45%) 55%, hsl(234, 46%, 33%) 90%)"
          className='mt-4 block'
          isLoading={isLoading}
        />
      </form>
    </section>
    </div>
  );

}

export default Login