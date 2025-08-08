import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Navigate, useLocation } from 'react-router';

const PeivateRoute = ({ children }) => {
    const loaction = useLocation();
    const { loading, user } = useContext(AuthContext)
    if (loading) {
        return <div className='flex justify-center mt-20'><progress className="progress progress-warning w-56"></progress></div>
    }
    if (user) {
        return children;
    }
    return (
        <div>
            <Navigate to='/login' state={{from: loaction}} replace></Navigate>
        </div>
    );
};

export default PeivateRoute;