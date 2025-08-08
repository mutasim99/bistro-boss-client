import React from 'react';
import PopularMenuCart from './PopularMenuCart';
import Cover from './Cover';
import { Link } from 'react-router';

const MenuCategory = ({ items, title, image }) => {
    return (

        <div className='mt-16'>
            {title && <Cover
                image={image}
                title={title}
            ></Cover>}
            <section className='grid md:grid-cols-2 gap-10 my-10'>

                {
                    items.map(item => <PopularMenuCart
                        key={item._id}
                        item={item}></PopularMenuCart>)
                }
            </section>
            <div className='flex justify-center items-center mt-4'>
                <Link to={`/order/${title}`} className='px-7 py-5 border-b-4 rounded-xl hover:text-yellow-600 hover:bg-amber-50'>order your favourite item</Link>
            </div>
        </div>
    );
};

export default MenuCategory;