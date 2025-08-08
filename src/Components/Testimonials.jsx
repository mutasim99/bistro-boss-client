import React, { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';


const Testimonials = () => {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch('reviews.json')
            .then(res => res.json())
            .then(data => setReviews(data))
    }, [])
    return (
        <section className='mb-24'>
            <section>
                <SectionTitle
                    subHeading='What Our Clients Say'
                    heading='TESTIMONIALS'
                ></SectionTitle>
                <section>
                    <div className='flex justify-center items-center'>
                        <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
                            {
                                reviews.map(review => <SwiperSlide key={review._id} className='px-20 text-center '>
                                    <div className='flex justify-center items-center mb-2.5'>
                                        <Rating
                                            style={{ maxWidth: 180 }}
                                            value={review.rating}
                                            readOnly
                                        />
                                    </div>
                                    <p>{review.details}</p>
                                    <h3 className='text-center text-3xl text-yellow-600 mt-1'>{review.name}</h3>
                                </SwiperSlide>)
                            }
                        </Swiper>
                    </div>
                </section>
            </section>

        </section>
    );
};

export default Testimonials;