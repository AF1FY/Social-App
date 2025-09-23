import React, { useContext, useEffect, useState } from 'react';
import { ShineButton } from '../../Components/Buttons/ShineButton';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from "zod";
import './Register.module.css'
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { authContext } from '../../Context/AuthContext';
const Register = () => {
  //* Getting data from context
  const { token, updateUsername } = useContext(authContext);
  //* Register's states
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const userSchema = z.object({
    name: z.string("Name is required").min(6, "Name must be atleast 6 characters"),
    email: z.email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be atleast 6 characters")
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "Invalid password"),
    rePassword: z.string("You have to confirm password"),
    dateOfBirth: z.coerce.date("Date is required")
      .refine(value => {
        const crntYear = new Date().getFullYear();
        const userYear = value.getFullYear();
        return crntYear - userYear >= 18
      }, "You must be 18 or above"
      )
      .refine(value => {
        const crntYear = new Date().getFullYear();
        const userYear = value.getFullYear();
        return crntYear - 100 <= userYear
      }, 'Invalid year'
      ),
    gender: z.enum(["male", "female"], "You must selects a gender"),
  }).refine(data => data.password === data.rePassword, {
    message: "Inmatching Passwords.",
    path: ["rePassword"]
  })

  const { register, handleSubmit, formState: { errors } } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: 'Saladin',
      email: 'Saladin@work.com',
      password: 'Pass@123',
      rePassword: 'Pass@123',
      dateOfBirth: '2001-01-01'
    },
    resolver: zodResolver(userSchema)
  });

  useEffect(() => {
    if (token)
      navigate('/')
  }, [])

  const signUp = async (user) => {
    setIsLoading(true);
    await axios.post('https://linked-posts.routemisr.com/users/signup', user)
      .then((data) => {
        toast.success('Successfully registered')
        console.log(data);
        updateUsername(user.name);
        setIsLoading(false);
        navigate('/');
      }).catch((e) => {
        toast.error(e.response.data.error);
        setIsLoading(false);
      })
  }

  return (
    <div className="h-[80vh] flex items-center">
      <section className='duck mt-12'>
      <h2 className='text-center text-sky-600 text-5xl font-bold my-10'>Linked Posts</h2>
      <form onSubmit={handleSubmit(signUp)} id="register-form" className='container-md p-5 bg-slate-700/10 rounded-xl shadow-lg shadow-black-500'>
        <h3 className='text-3xl text-sky-600 my-3 font-bold'>Join Us</h3>

        <input id='name' name='name' type="text" placeholder="Saladin" className="input input-lg   w-full my-3 rounded-xl border-2"
          {...register('name')} />
        {errors.name && <span className='text-red-400 ms-1'>{errors.name.message}</span>}

        <input id='email' name='email' type="email" placeholder="salahEldin87@gmail.com" className="input input-lg   w-full my-3 rounded-xl border-2"
          {...register('email')} />
        {errors.email && <span className='text-red-400 ms-1'>{errors.email.message}</span>}

        <input id='password' name='password' type="password" placeholder="pass123" className="input input-lg   w-full my-3 rounded-xl border-2"
          {...register('password')} />
        {errors.password && <span className='text-red-400 ms-1'>{errors.password.message}</span>}

        <input id='rePassword' name='rePassword' type="password" placeholder="pass123" className="input input-lg   w-full my-3 rounded-xl border-2"
          {...register('rePassword')} />
        {errors.rePassword && <span className='text-red-400 ms-1'>{errors.rePassword.message}</span>}

        <input id='dateOfBirth' name='dateOfBirth' type="date" className="input input-lg   w-full my-3 rounded-xl border-2"
          {...register('dateOfBirth')} />
        {errors.dateOfBirth && <span className='text-red-400 ms-1'>{errors.dateOfBirth.message}</span>}

        <div className="flex gap-12 my-3">
          <div className="flex items-center">
            <input id='male' type="radio" name="gender" value="male" className="text-sky-600 radio "
              {...register('gender')} defaultChecked />
            <label className="ms-3" htmlFor="male">Male</label>
          </div>
          <div className="flex items-center">
            <input id='female' type="radio" name="gender" value="female" className="text-sky-600 radio"
              {...register('gender')} />
            <label className="ms-3 text-uppercase" htmlFor="female">Female</label>
          </div>
        </div>
        {errors.gender && <span className='text-red-400 ms-1'>{errors.gender.message}</span>}

        <ShineButton
          label={isLoading ? (<span className="loading loading-spinner text-accent"></span>) : "Sign up"}
          size="md"
          bgColor="linear-gradient(325deg, hsl(217 100% 56%) 0%, hsl(194 100% 69%) 55%, hsl(217 100% 56%) 90%)"
          className='my-4 block'
          isLoading={isLoading}
        />
        <span className='text-sky-600 hover:text-primary'>
          <Link to={'/login'}>Already has account</Link>
        </span>

      </form>
    </section>
    </div>
    
  );
};

export default Register;