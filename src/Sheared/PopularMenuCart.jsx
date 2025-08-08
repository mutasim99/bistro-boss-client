import React from 'react';

const PopularMenuCart = ({ item }) => {
    const { name, recipe, image, price } = item
    return (
        <div className='flex  items-center space-x-2'>
            <div>
                <img  className='w-32 object-cover rounded-tr-[200px] rounded-br-[200px] rounded-bl-[200px]' src={image} alt="" />
            </div>
            <div>
                <h3 className='uppercase text-xl'>{name}</h3>
                <p>{recipe}</p>
            </div>
            <div>
                <p className='text-yellow-600'>$ {price}</p>
            </div>
        </div>
    );
};

export default PopularMenuCart;