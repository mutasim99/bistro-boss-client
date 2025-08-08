import React from 'react';
import img from '../assets/assets/home/chef-service.jpg'

const Description = () => {
    return (
        <div className='my-24 max-w-10/12 mx-auto relative'>
            <div>
                <img className='rounded-lg' src={img} alt="" />
            </div>
            <div className='absolute flex flex-col inset-0 justify-center items-center'>
                <div className='bg-white text-center px-10 py-8 rounded-xl max-w-3xl'>
                    <h2 className='text-3xl font-semibold'>Bistro Boss</h2>
                    <p className='mt-2.5 text-[#151515]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia optio modi non animi quam minus eum accusantium nostrum distinctio quisquam earum dicta temporibus nam repudiandae architecto repellat qui magnam hic accusamus ipsa, aspernatur reprehenderit velit doloremque. Ipsa ea atque nobis nihil iusto expedita ipsum? Odit ipsa dolores nihil atque repudiandae?</p>
                </div>
            </div>
        </div>
    );
};

export default Description;