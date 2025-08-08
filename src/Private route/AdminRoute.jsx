import React from 'react';
import UseAuth from '../Hooks/UseAuth';
import UseAdmin from '../Hooks/UseAdmin';
import { Navigate, useLocation } from 'react-router';

const AdminRoute = ({ children }) => {
    const { user, loading } = UseAuth();
    const [isAdmin, isAdminLoading] = UseAdmin();
    const loaction = useLocation()
    if (loading || isAdminLoading) {
        return <div className='flex justify-center mt-20'><progress className="progress progress-warning w-56"></progress></div>
    }
    if (user && isAdmin) {
        return children;
    }
    return <Navigate to='/login' state={{ from: loaction }} replace></Navigate>
};

export default AdminRoute;