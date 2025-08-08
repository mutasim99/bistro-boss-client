import React, { useState } from 'react';
import Cover from '../Sheared/Cover';
import coverImg from '../assets/assets/shop/banner2.jpg'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { Helmet } from 'react-helmet-async';
import useMenu from '../Hooks/UseMenu';
import ChefRecomendationCart from './ChefRecomendationCart';
import { useParams } from 'react-router';

const FoodOrder = () => {
    const categories = ['salad', 'pizza', 'soup', 'desserts', 'drink']
    const { category } = useParams();
    const initialIndex = categories.indexOf(category)
    const [tabIndex, setTabIndex] = useState(initialIndex)
    const [menu, offered, dessert, pizza, salad, soup, drinks] = useMenu();
    return (
        <div>
            <Helmet>
                <title>Bistro Boss || Order</title>
            </Helmet>
            <Cover
                title='Order Your Favourite food'
                image={coverImg}
            ></Cover>

            <div className='mt-8'>
                <Tabs defaultIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                    <TabList>
                        <Tab>salad</Tab>
                        <Tab>pizza</Tab>
                        <Tab>soup</Tab>
                        <Tab>desserts</Tab>
                        <Tab>drink</Tab>
                    </TabList>

                    <TabPanel>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
                            {
                                salad.map(item => <ChefRecomendationCart
                                    key={item._id}
                                    item={item}
                                ></ChefRecomendationCart>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
                            {
                                pizza.map(item => <ChefRecomendationCart
                                    key={item._id}
                                    item={item}
                                ></ChefRecomendationCart>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
                            {
                                soup.map(item => <ChefRecomendationCart
                                    key={item._id}
                                    item={item}
                                ></ChefRecomendationCart>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
                            {
                                dessert.map(item => <ChefRecomendationCart
                                    key={item._id}
                                    item={item}
                                ></ChefRecomendationCart>)
                            }
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6'>
                            {
                                drinks.map(item => <ChefRecomendationCart
                                    key={item._id}
                                    item={item}
                                ></ChefRecomendationCart>)
                            }
                        </div>
                    </TabPanel>
                </Tabs>
            </div>
        </div>
    );
};

export default FoodOrder;