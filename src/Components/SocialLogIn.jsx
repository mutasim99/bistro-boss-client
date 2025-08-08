import React from 'react';
import { FcGoogle } from "react-icons/fc";
import UseAuth from '../Hooks/UseAuth';
import UseAxiosPublic from '../Hooks/UseAxiosPublic';
import { useLocation, useNavigate } from 'react-router';

const SocialLogIn = () => {
    const { SigInWithGoogle, setUser, } = UseAuth();
    const axiosPublic = UseAxiosPublic();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const handleGooleLogIn = () => {
        SigInWithGoogle()
            .then(result => {
                const currentUser = result.user;
                setUser(currentUser);
                const userInfo = {
                    name: currentUser.displayName,
                    email: currentUser.email,
                    photoURL: currentUser.photoURL
                }
                axiosPublic.post('/users', userInfo)
                    .then(result => {
                        console.log(result.data);
                    })
                navigate(from, { replace: true })

            })
    }
    return (
        <div className='mt-2.5 flex justify-center items-center'>
            <div>
                <button onClick={handleGooleLogIn} className='flex items-center gap-1.5 btn btn-lg text-lg'><FcGoogle className='text-2xl'></FcGoogle> LogIn with Google</button>
            </div>
        </div>
    );
};

export default SocialLogIn;