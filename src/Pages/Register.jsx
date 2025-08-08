import React, { useContext, useState } from 'react';
import registerimg from '../assets/assets/others/authentication1.png'
import './logIn.css'
import { useForm } from "react-hook-form";
import { AuthContext } from '../Provider/AuthProvider';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogIn from '../Components/SocialLogIn';
import UseAxiosPublic from '../Hooks/UseAxiosPublic';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { createUser, setUser, UpdateUser } = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";
    const axiosPblic = UseAxiosPublic();

    const onSubmit = data => {
        createUser(data.email, data.password)
            .then(result => {
                UpdateUser({ displayName: data.name, photoURL: data.photo })
                    .then(() => {
                        const user = result.user;
                        setUser(user);
                        const dbInfo = { name: data.name, email: data.email, photoURL: data.photo }
                        axiosPblic.post('/users', dbInfo)
                            .then(result => {
                                if (result.data.insertedId) {
                                    Swal.fire({
                                        position: "top-end",
                                        icon: "success",
                                        title: "Registered successfully",
                                        showConfirmButton: false,
                                        timer: 1500
                                    });
                                }
                            })
                        navigate(from, { replace: true })
                    })

            })
            .catch(err => {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: `${err.message}`,
                    showConfirmButton: false,
                    timer: 1500
                });
            })
    }
    return (
        <div className='logIn_bg'>
            <div className='flex flex-col gap-12 md:flex-row justify-between items-center px-28 py-36'>
                <div className='flex-1 shadow-xl rounded-lg p-6'>
                    <h2 className='text-center text-3xl font-bold mt-1.5 p-4'>Register now!!</h2>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='mt-4'>
                            <label htmlFor="email" className="block text-sm font-medium ">Name :</label>
                            <input
                                type="text"
                                name="name"
                                {...register("name", { required: true })}
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your Name"
                            />
                            {errors.name && <span className='text-red-500 mt-0.5'>Name is required</span>}
                        </div>
                        <div className='mt-4'>
                            <label htmlFor="email" className="block text-sm font-medium ">PhotoUrl :</label>
                            <input
                                type="url"
                                name="photo"
                                {...register("photo", { required: true })}
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your Name"
                            />
                            {errors.name && <span className='text-red-500 mt-0.5'>phtoUrl is required</span>}
                        </div>
                        <div className='mt-4'>
                            <label htmlFor="email" className="block text-sm font-medium ">Email :</label>
                            <input
                                type="email"
                                name="email"
                                {...register("email", { required: true })}
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                            />
                            {errors.email && <span className='text-red-500 mt-0.5'>Email is required</span>}
                        </div>
                        <div className='mt-4 relative'>
                            <label htmlFor="email" className="block text-sm font-medium ">Password :</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                {...register("password", {
                                    required: true,
                                    minLength: 6,
                                    maxLength: 10,
                                    pattern: /(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).+/
                                })}
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your password"
                            />
                            <button type='button' className='absolute bottom-2 right-3' onClick={() => setShowPassword(!showPassword)}>
                                {
                                    showPassword ? <FaRegEye></FaRegEye> : <FaRegEyeSlash></FaRegEyeSlash>
                                }
                            </button>
                            {errors.password?.type === 'minLength' && <p className='text-red-500 mt-0.5'>Password must be 6 character or more</p>}
                            {errors.password?.type === 'maxLength' && <p className='text-red-500 mt-0.5'>Password should less than 10 characters</p>}
                            {errors.password?.type === 'pattern' && <p className='text-red-500 mt-0.5'>Password should constain atleast one uppercase one lowercase and one special character</p>}
                        </div>
                        <div className='mt-4'>
                            <input className='w-full p-1.5 bg-[#D1A054B3] text-white font-semibold rounded-sm' type="submit" value="Register" name="" id="" />
                        </div>
                    </form>
                    <p className='text-center mt-1.5'>Already have account? <Link to='/login' className='underline'>LogIn</Link> </p>
                    <div>
                        <SocialLogIn></SocialLogIn>
                    </div>
                </div>
                <div className='flex-1'>
                    <img
                        className='object-cover h-[450px] rounded-lg'
                        src={registerimg} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Register;