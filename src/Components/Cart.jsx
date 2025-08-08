import React from 'react';
import UseCart from '../Hooks/UseCart';
import { MdOutlineDeleteForever } from "react-icons/md";
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import Swal from 'sweetalert2';
import SectionTitle from './SectionTitle';
import { Link } from 'react-router';

const Cart = () => {
    const [cart, refetch] = UseCart();
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
    const axiosSecure = UseAxiosSecure()
    const handleDelete = id => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axiosSecure.delete(`/carts/${id}`)
                    .then(res => {
                        if (res.data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                        refetch();
                    })
            }
        });
    }
    return (
        <div>
            <section>
                <SectionTitle
                    subHeading='Hurry Up!'
                    heading='MANAGE ALL ITEMS'
                ></SectionTitle>
            </section>
            <div className='flex justify-evenly'>
                <h2 className='text-3xl'>Total Items {cart.length}</h2>
                <h2 className='text-3xl'>Total Price ${totalPrice}</h2>
                <Link to='/dashboard/payments'>
                    <button className='btn btn-accent'>Pay</button>
                </Link>
            </div>

            <div className="overflow-x-auto mt-8 ml-8">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Item image</th>
                            <th>Item name</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            cart.map((item, index) => <tr key={item._id}>
                                <th>{index + 1} </th>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={item.image}
                                                    alt="Avatar Tailwind CSS Component" />
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <h3 className="text-lg font-semibold">{item.name}</h3>
                                </td>
                                <td>${item.price}</td>
                                <th>
                                    <button className="btn btn-ghost" onClick={() => handleDelete(item._id)}><MdOutlineDeleteForever className='text-3xl text-red-600'></MdOutlineDeleteForever></button>
                                </th>
                            </tr>)
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Cart;