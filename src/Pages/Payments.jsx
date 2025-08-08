import React from 'react';
import SectionTitle from '../Components/SectionTitle';

import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import Checkout from '../Components/Checkout';




const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_API_PUBLISHABLE_KEY)
const Payments = () => {
    return (
        <div>
            <SectionTitle
                heading='payment now!!'
                subHeading='what is looking for'
            ></SectionTitle>

            <div className='max-w-11/12 mx-auto'>
                <Elements stripe={stripePromise}>
                    <Checkout></Checkout>
                </Elements>
            </div>
        </div>
    );
};

export default Payments;