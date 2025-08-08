import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useEffect, useState } from 'react';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';
import UseCart from '../Hooks/UseCart';
import UseAuth from '../Hooks/UseAuth';

const Checkout = () => {
    const [error, setError] = useState('');
    const [clientSecret, setClientSecret] = useState('');
    const [transactionId, setTeansactionId] = useState('');
    const stripe = useStripe();
    const elements = useElements();
    const { user } = UseAuth();

    const axiosSecure = UseAxiosSecure();
    const [cart] = UseCart();
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)


    useEffect(() => {
        axiosSecure.post('/create-payment-intent', { price: totalPrice })
            .then(res => {
                setClientSecret(res.data.clientSecret)
            })
    }, [axiosSecure, totalPrice])

    const handleSubmit = async (e) => {
        e.preventDefault();


        if (!stripe || !elements) {
            return;
        }

        const card = elements.getElement(CardElement);

        if (card === null) {
            return;
        }

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card
        })

        if (error) {
            console.log('[error]', error);
            setError(error.message);
        }
        else {
            console.log('[paymentMethod]', paymentMethod);
            setError('');
        }

        /* confirm payment */

        const { paymentIntent, error: confirmCardError } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: card,
                billing_details: {
                    name: user.name || 'annonymous',
                    email: user.email || 'annonymoous'
                }
            }
        })
        if (confirmCardError) {
            console.log('error', confirmCardError);
        }
        else {
            if (paymentIntent.status === 'succeeded') {
                setTeansactionId(paymentIntent.id);
                const paymentinfo = {
                    userName: user?.displayName,
                    email: user?.email,
                    cartIds: cart.map(item => item._id),
                    menuIds: cart.map(item => item.menuId),
                    transactionId: paymentIntent.id,
                    price: totalPrice,
                    date: new Date()
                }
                axiosSecure.post('payments', paymentinfo)
                .then(res=>{
                    console.log(res.data);
                })
            }
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <CardElement
                options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#9e2146',
                        },
                    },
                }}
            />
            <button className='mt-2 btn btn-accent' type="submit" disabled={!stripe || !clientSecret}>
                Pay
            </button>
            <p className='text-red-600'>{error}</p>
            <p className='text-green-500'>{transactionId}</p>
        </form>
    );
};

export default Checkout;