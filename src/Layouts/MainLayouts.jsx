import React from 'react';
import { Outlet, useLocation } from 'react-router';
import Navbar from '../Sheared/Navbar';
import Footer from '../Sheared/Footer';

const MainLayouts = () => {
    const location = useLocation()
    const noHeaderFooter = location.pathname.includes('/login') || location.pathname.includes('/register')
    return (
        <div className='max-w-11/12 mx-auto'>
            {noHeaderFooter || <Navbar></Navbar>}
            <Outlet></Outlet>
            {noHeaderFooter || <Footer></Footer>}
        </div>
    );
};

export default MainLayouts;