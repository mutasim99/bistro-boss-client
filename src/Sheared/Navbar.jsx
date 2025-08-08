import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { BsCartDash } from "react-icons/bs";
import UseCart from '../Hooks/UseCart';

const Navbar = () => {
    const { user, SignOutUser } = useContext(AuthContext)
    const [cart] = UseCart()
    const links = <>
        <li><NavLink to='/'>Home</NavLink></li>
        <li><NavLink to='/menu'>Our Menu</NavLink></li>
        <li><NavLink to='/order/salad'>Order Food</NavLink></li>
        <li><NavLink to='/secret'>Secrect</NavLink></li>
        <li><NavLink to='/dashboard'>Dashboard</NavLink></li>

    </>
    const handleLogOut = () => {
        SignOutUser()
            .then(() => {

            })
    }
    return (
        <div className="navbar bg-black fixed z-10 opacity-70 text-[#FFFFFF] w-11/12">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div>
                    <h4 className="text-xl font-bold">BISTRO BOSS</h4>
                    <p>R e s t a u r a n t</p>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {links}
                </ul>
            </div>
            <div className="navbar-end mr-4">
                <Link to='/dashboard/cart'>
                    <button className="btn mr-4 text-lg font-bold">
                        <BsCartDash></BsCartDash>
                        <div className="badge badge-accent  badge-sm">+{cart.length}</div>
                    </button>
                </Link>
                {
                    user && user?.email ?
                        <div className='flex items-center gap-2'>
                            <img
                                className='h-10 w-10 rounded-full'
                                src={user.photoURL} alt="" />
                            <p className='text-lg font-bold'>{user.displayName}</p>
                            <button onClick={handleLogOut} className='btn font-bold'>LogOut</button>
                        </div> : <div>
                            <NavLink to='/login' className='btn'>LogIn</NavLink>
                        </div>
                }
            </div>
        </div>
    );
};

export default Navbar;