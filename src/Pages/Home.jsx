import React from 'react';
import Banner from '../Components/Banner';
import CategoyFood from '../Components/CategoyFood';
import Description from '../Components/Description';
import PopularMenu from '../Sheared/PopularMenu';
import MobileContact from '../Components/MobileContact';
import ChefRecomendation from '../Components/ChefRecomendation';
import Featured from '../Components/Featured';
import Testimonials from '../Components/Testimonials';
import { Helmet } from 'react-helmet-async';


const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Bistro Boss</title>
            </Helmet>
            <Banner></Banner>
            <CategoyFood></CategoyFood>
            <Description></Description>
            <PopularMenu></PopularMenu>
            <MobileContact></MobileContact>
            <ChefRecomendation></ChefRecomendation>
            <Featured></Featured>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;