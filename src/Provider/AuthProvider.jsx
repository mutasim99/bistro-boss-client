import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from '../Firebase/firebase.config';
import { GoogleAuthProvider } from "firebase/auth";
import UseAxiosPublic from '../Hooks/UseAxiosPublic';
const provider = new GoogleAuthProvider();
export const AuthContext = createContext(null)

const AuthProvider = ({ children }) => {
    const axiosPublic = UseAxiosPublic();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const SignInUser = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password);
    }
    const SigInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, provider)
    }

    const UpdateUser = (updateData) => {
        return updateProfile(auth.currentUser, updateData)
    }

    const SignOutUser = () => {
        return signOut(auth)
    }

    const authInfo = {
        user,
        setUser,
        loading,
        createUser,
        SignInUser,
        SigInWithGoogle,
        UpdateUser,
        SignOutUser
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            if (currentUser) {
                const userInfo = { email: currentUser.email }
                axiosPublic.post('/jwt', userInfo)
                    .then(res => {
                        const token = res.data.token;
                        if (token) {
                            localStorage.setItem('access-token', token)
                        }
                        setLoading(false)
                    })
            }
            else {
                localStorage.removeItem('access-token')
            }
            setLoading(false)
        })
        return () => {
            return unsubscribe();
        }
    }, [])
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;