import React from 'react';
import SectionTitle from './SectionTitle';
import featuredImg from '../assets/assets/home/featured.jpg'
import './featured.css'

const Featured = () => {
    const date = new Date();
    const formatedDate = date.toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric"
    })
    return (
        <section className='featured-item bg-fixed mb-24'>
            <section className='py-32 px-80'>
                <section >
                    <SectionTitle
                        subHeading='Check it out'
                        heading='FROM OUR MENU'
                    ></SectionTitle>
                </section>
                <section>
                    <div className='md:flex justify-center items-center gap-10 text-white'>
                        <div>
                            <img src={featuredImg} alt="" />
                        </div>
                        <div className='text-center bg-neutral-400/75 p-6 rounded-sm'>
                            <h3 className='text-center text-xl'>{formatedDate}</h3>
                            <h3 className='text-center text-2xl uppercase'>where i can get some???</h3>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quidem similique ab libero, perspiciatis cum necessitatibus quos, inventore repellat quam, porro cumque voluptas exercitationem reprehenderit? Dicta omnis, optio distinctio provident eos quae eum cumque, accusantium numquam debitis laborum nostrum esse ipsa</p>
                        </div>
                    </div>
                </section>
            </section>
        </section>
    );
};

export default Featured;