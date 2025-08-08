import React from 'react';
import { createBrowserRouter } from 'react-router';
import MainLayouts from '../Layouts/MainLayouts';
import Home from '../Pages/Home';
import Menu from '../Components/Menu';
import FoodOrder from '../Components/FoodOrder';
import LogIn from '../Pages/LogIn';
import Register from '../Pages/Register';
import PeivateRoute from '../Private route/PeivateRoute';
import Secrects from '../Components/Secrects';
import DashBoardLayouts from '../Layouts/DashBoardLayouts';
import Cart from '../Components/Cart';
import Allusers from '../Pages/Allusers';
import AddItems from '../Pages/AddItems';
import AdminRoute from '../Private route/AdminRoute';
import Payments from '../Pages/Payments';

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayouts></MainLayouts>,
        children: [
            {
                path: '/',
                element: <Home></Home>
            },
            {
                path: '/menu',
                element: <Menu></Menu>
            },
            {
                path: '/order/:category',
                element: <FoodOrder></FoodOrder>
            },
            {
                path: '/login',
                element: <LogIn></LogIn>
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: '/secret',
                element: <PeivateRoute>
                    <Secrects></Secrects>
                </PeivateRoute>
            }
        ]
    },
    {
        path: '/dashboard',
        element: <PeivateRoute>
            <DashBoardLayouts></DashBoardLayouts>
        </PeivateRoute>,
        children: [
            {
                path: '/dashboard/cart',
                element: <Cart></Cart>
            },
            {
                path: '/dashboard/users',
                element: <AdminRoute><Allusers></Allusers></AdminRoute>
            },
            {
                path: '/dashboard/additems',
                element: <AdminRoute><AddItems></AddItems></AdminRoute>
            },
            {
                path: '/dashboard/payments',
                element: <Payments></Payments>
            }
        ]
    }
])

export default router;