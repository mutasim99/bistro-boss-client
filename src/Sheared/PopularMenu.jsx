import PopularMenuCart from './PopularMenuCart';
import SectionTitle from '../Components/SectionTitle';
import { Link } from 'react-router';
import useMenu from '../Hooks/UseMenu';

const PopularMenu = () => {
    const [menu] = useMenu()
    const popularItem = menu.filter(item => item.category === 'popular')

    return (
        <div className='mb-24'>
            <section>
                <SectionTitle
                    subHeading='Check it out'
                    heading='FROM OUR MENU'
                ></SectionTitle>
            </section>
            <section className='grid md:grid-cols-2 gap-10'>
                {
                    popularItem.map(item => <PopularMenuCart
                        key={item._id}
                        item={item}></PopularMenuCart>)
                }
            </section>
            <div className='flex justify-center items-center mt-4'>
                <Link className='px-7 py-5 border-b-4 rounded-xl hover:text-yellow-600 hover:bg-amber-50'>View full menu</Link>
            </div>
        </div>
    );
};

export default PopularMenu;