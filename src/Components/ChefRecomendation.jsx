import React, { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import ChefRecomendationCart from './ChefRecomendationCart';

const ChefRecomendation = () => {
    const [offered, setOffered] = useState([]);

    useEffect(() => {
        fetch('menu.json')
            .then(res => res.json())
            .then(data => {
                const offerdItem = data.filter(item => item.category === "offered")
                setOffered(offerdItem)
            })
    }, [])
    return (
        <section className='mb-24'>
            <section>
                <SectionTitle
                    subHeading='Should Try'
                    heading='CHEF RECOMMENDS'
                ></SectionTitle>
            </section>
            <section className='grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-10'>
                {
                    offered.map(item => <ChefRecomendationCart
                        key={item._id}
                        item={item}
                    ></ChefRecomendationCart>)
                }
            </section>
        </section>
    );
};

export default ChefRecomendation;