import React, { useContext, useEffect, useRef, useState } from 'react';
import loginImg from '../assets/assets/others/authentication1.png'
import './logIn.css'
import { loadCaptchaEnginge, LoadCanvasTemplate, validateCaptcha } from 'react-simple-captcha';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import SocialLogIn from '../Components/SocialLogIn';

const LogIn = () => {
    const capthaRef = useRef(null)
    const [disable, setDisable] = useState(true)
    const { SignInUser } = useContext(AuthContext)
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    useEffect(() => {
        loadCaptchaEnginge(2)
    }, [])

    const handleLogInForm = e => {
        e.preventDefault();
        const form = new FormData(e.target)
        const email = form.get('email')
        const password = form.get('password')

        SignInUser(email, password)
            .then(result => {
                console.log(result.user);
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "LogIn sucessfully",
                    showConfirmButton: false,
                    timer: 1500
                });
                navigate(from, { replace: true })
            })

    }

    const handleCaptcha = () => {
        const user_captcha_value = capthaRef.current.value;
        if (validateCaptcha(user_captcha_value)) {
            setDisable(false)
        }

    }
    return (
        <div className='logIn_bg'>
            <div className='flex flex-col gap-12 md:flex-row justify-between items-center py-28 px-36'>
                <div className='flex-1'>
                    <img
                        className='h-[450px] object-cover rounded-lg'
                        src={loginImg} alt="" />
                </div>
                <div className='flex-1 shadow-xl p-6 rounded-lg'>
                    <form onSubmit={handleLogInForm}>
                        <h2 className='text-center text-3xl font-semibold'>LogIn now</h2>
                        <div className='mt-4'>
                            <label htmlFor="email" className="block text-sm font-medium ">Email :</label>
                            <input
                                type="email"

                                name="email"
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        <div className='mt-4'>
                            <label htmlFor="email" className="block text-sm font-medium ">Password :</label>
                            <input
                                type="password"
                                name="password"
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your password"
                                required
                            />

                        </div>
                        <div className='mt-4'>
                            <LoadCanvasTemplate />
                            <input
                                type="text"
                                ref={capthaRef}
                                name="captcha"
                                className="w-full px-4 py-2 mt-1 rounded-lg  bg-opacity-50  border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter the captcha above"
                                required
                            />
                            <button className='btn w-full mt-1.5 rounded-sm btn-sm bg-violet-400 text-white font-semibold' type='button' onClick={handleCaptcha}>Valided captcha</button>
                        </div>
                        <div className='mt-4'>
                            <button className='w-full p-1.5 bg-[#D1A054B3] text-white font-semibold rounded-sm' disabled={disable}>LogIn</button>
                        </div>
                    </form>
                    <p className='text-center mt-1'>Don't have an account <Link to='/register' className='underline'>register</Link></p>
                    <div>
                        <SocialLogIn></SocialLogIn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogIn;