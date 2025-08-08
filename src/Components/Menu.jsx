import React from 'react';
import { Helmet } from 'react-helmet-async';
import Cover from '../Sheared/Cover';
import bannerImg from '../assets/assets/menu/banner3.jpg'
import SectionTitle from './SectionTitle';
import useMenu from '../Hooks/UseMenu';
import MenuCategory from '../Sheared/MenuCategory';
import dessertImg from '../assets/assets/menu/dessert-bg.jpeg'
import pizzaImg from '../assets/assets/menu/pizza-bg.jpg'
import saladImg from '../assets/assets/menu/salad-bg.jpg'
import soupImg from '../assets/assets/menu/soup-bg.jpg'

const Menu = () => {
    const [menu] = useMenu()
    const offered = menu.filter(item => item.category === "offered");
    const dessert = menu.filter(item => item.category === "dessert");
    const pizza = menu.filter(item => item.category === "pizza");
    const salad = menu.filter(item => item.category === "salad");
    const soup = menu.filter(item => item.category === "soup");
    return (
        <div className='mb-24'>
            <Helmet>
                <title>Bistro Boss || Menu</title>
            </Helmet>
            <Cover
                image={bannerImg}
                title='our menu'
            ></Cover>
            <section className='mt-20'>
                <SectionTitle
                    subHeading="Don't miss"
                    heading="TODAY'S OFFER"
                ></SectionTitle>
                {/* offered items */}
                <MenuCategory
                    items={offered}
                ></MenuCategory>

                {/* Dessert Item */}
                <MenuCategory
                    title="desserts"
                    items={dessert}
                    image={dessertImg}
                ></MenuCategory>

                {/*Pizza items  */}
                <MenuCategory
                    title="pizza"
                    items={pizza}
                    image={pizzaImg}
                ></MenuCategory>

                {/* Salad Items */}
                <MenuCategory
                    title="salad"
                    items={salad}
                    image={saladImg}
                ></MenuCategory>

                {/* soup item */}

                <MenuCategory
                    title="soup"
                    items={soup}
                    image={soupImg}
                ></MenuCategory>
            </section>
        </div>
    );
};

export default Menu; 