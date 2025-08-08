import React from 'react';
import { NavLink, Outlet } from 'react-router';
import SectionTitle from '../Components/SectionTitle';
import { FaBook, FaHome, FaList, FaUsers } from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import { GiShoppingBag } from "react-icons/gi";
import { HiOutlineMail } from "react-icons/hi";
import { BsCart4 } from "react-icons/bs";
import UseCart from '../Hooks/UseCart';
import UseAdmin from '../Hooks/UseAdmin';



const DashBoardLayouts = () => {
    const [cart] = UseCart();
    // const [isAdmin] = UseAdmin();
    const [isAdmin] = UseAdmin();
    return (
        <div className='w-11/12 mx-auto  flex'>
            <div className='w-2/12 min-h-screen bg-[#D1A054]'>
                <h2 className='text-3xl font-bold text-center uppercase mt-2.5'>bistro boss</h2>
                <p className='uppercase text-center'>r  e  s  t  a  u  r  a  n  t</p>

                <div className='mt-20 w-full '>
                    {
                        isAdmin ? <>
                            <ul className='ml-6'>
                                <li><NavLink to='/dashboard/home' className='flex items-center gap-0.5'>
                                    <FaHome></FaHome>
                                    Admin Home
                                </NavLink></li>
                                <li><NavLink to='/dashboard/additems' className='flex items-center gap-0.5'>
                                    <ImSpoonKnife></ImSpoonKnife>
                                    Add Items
                                </NavLink></li>
                                <li><NavLink to='/dashboard/mangeitem' className='flex items-center gap-0.5'>
                                    <FaList></FaList>
                                    Manage Item
                                </NavLink></li>
                                <li><NavLink to='/dashboard/bookings' className='flex items-center gap-0.5'>
                                    <FaBook></FaBook>
                                    Manage Booking
                                </NavLink></li>
                                <li><NavLink to='/dashboard/users' className='flex items-center gap-0.5'>
                                    <FaUsers></FaUsers>
                                    All users
                                </NavLink></li>
                            </ul>
                            <div className="divider divider-accent w-full p-2 mt-10"></div>
                            <ul className='ml-6'>
                                <li><NavLink to='/' className='flex items-center gap-0.5'>
                                    <FaHome></FaHome>
                                    Home
                                </NavLink></li>
                                <li><NavLink to='/menu' className='flex items-center gap-0.5'>
                                    <FaList></FaList>
                                    Menu
                                </NavLink></li>
                                <li><NavLink to='/dashboard/shop' className='flex items-center gap-0.5'>
                                    <GiShoppingBag></GiShoppingBag>
                                    Shop
                                </NavLink></li>
                                <li><NavLink to='/dashboard/Cart' className='flex items-center gap-0.5'>
                                    <BsCart4></BsCart4>
                                    My Cart
                                </NavLink></li>
                                <li><NavLink to='/dashboard/contact' className='flex items-center gap-0.5'>
                                    <HiOutlineMail></HiOutlineMail>
                                    Contact
                                </NavLink></li>
                            </ul>
                        </>
                            :
                            <>
                                <ul className='ml-6'>
                                    <li><NavLink to='/' className='flex items-center gap-0.5'>
                                        <FaHome></FaHome>
                                        Home
                                    </NavLink></li>
                                    <li><NavLink to='/menu' className='flex items-center gap-0.5'>
                                        <FaList></FaList>
                                        Menu
                                    </NavLink></li>
                                    <li><NavLink to='/dashboard/shop' className='flex items-center gap-0.5'>
                                        <GiShoppingBag></GiShoppingBag>
                                        Shop
                                    </NavLink></li>
                                    <li><NavLink to='/dashboard/Cart' className='flex items-center gap-0.5'>
                                        <BsCart4></BsCart4>
                                        My Cart
                                    </NavLink></li>
                                    <li><NavLink to='/dashboard/contact' className='flex items-center gap-0.5'>
                                        <HiOutlineMail></HiOutlineMail>
                                        Contact
                                    </NavLink></li>
                                </ul>
                            </>
                    }
                </div>
            </div>
            <div className='flex-1 mt-10'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default DashBoardLayouts;