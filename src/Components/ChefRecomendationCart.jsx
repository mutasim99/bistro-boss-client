import React from 'react';
import UseAuth from '../Hooks/UseAuth';
import Swal from 'sweetalert2'
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import UseCart from '../Hooks/UseCart';


const ChefRecomendationCart = ({ item }) => {
    const navigate = useNavigate();
    const location = useLocation()
    const { image, name, recipe, _id, price } = item
    const { user } = UseAuth()
    const axiosSecure = UseAxiosSecure();
    const [, refetch] = UseCart()
    const handleAddToCart = food => {
        if (user && user.email) {
            const cartInfo = {
                menuId: _id,
                email: user.email,
                name,
                image,
                recipe,
                price
            }
            axiosSecure.post('/carts', cartInfo)
                .then(result => {
                    if (result.data.insertedId) {
                        Swal.fire({
                            title: `${name} successfully added to the cart`,
                            icon: "success",
                            draggable: true
                        });
                        // use refetch
                        refetch();
                    }
                })


        }
        else {
            Swal.fire({
                title: "You are not loggedIn",
                text: "Please logIn to add to the cart",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes"
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/login', { state: { from: location } })
                }
            });
        }
    }
    return (
        <div className="card bg-base-100  shadow-sm">
            <figure>
                <img
                    className='object-cover '
                    src={image}
                    alt="food"
                />
            </figure>
            <div className="card-body items-center text-center">
                <h2 className="card-title">{name}</h2>
                <p>{recipe}</p>
                <p className='text-center'>price: ${price}</p>
                <div className="card-actions text-center">
                    <button onClick={() => handleAddToCart(item)} className="px-7 py-5 border-b-4 rounded-xl hover:text-yellow-600 hover:bg-amber-50 ">Add to cart</button>
                </div>
            </div>
        </div>
    );
};

export default ChefRecomendationCart;