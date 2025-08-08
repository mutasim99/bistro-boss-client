import React from 'react';
import SectionTitle from '../Components/SectionTitle';
import { useForm } from "react-hook-form"
import { FaUtensils } from "react-icons/fa6";
import UseAxiosPublic from '../Hooks/UseAxiosPublic';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';


const vite_image_hosting = import.meta.env.VITE_IMAGE_HOSTING_KEY;
const image_hosting_api = `https://api.imgbb.com/1/upload?key=${vite_image_hosting}`

const AddItems = () => {
    const axiosPublic = UseAxiosPublic();
    const axiosSecure = UseAxiosSecure();
    const { register, handleSubmit } = useForm()
    const onSubmit = async (data) => {
        console.log(data);
        const imageFile = { image: data.image[0] }
        const res = await axiosPublic.post(image_hosting_api, imageFile, {
            headers: { "Content-Type": "multipart/form-data" },
        })
        console.log(res.data)
        if (res.data.success) {
            const menuItem = {
                name: data.name,
                category: data.category,
                price: parseFloat(data.price),
                image: res.data.data.display_url,
                recipe: data.recipe,
            }

            const menuRes = await axiosSecure.post('/menu', menuItem)
            console.log(menuRes.data);
        }
    }

    return (
        <div>
            <div className='flex justify-center'>
                <SectionTitle
                    heading="ADD AN ITEM"
                    subHeading="What's new?"
                ></SectionTitle>
            </div>
            <div className='ml-10 max-w-8/12 mx-auto'>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='w-full'>
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend text-lg font-semibold">Recipe name*</legend>
                            <input type="text" name='name' {...register("name")} className="input w-full" placeholder="recipe name" />
                        </fieldset>
                    </div>
                    <div className='flex gap-6 my-6'>
                        <div className='flex-1'>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-lg font-semibold">Category*</legend>
                                <select {...register("category")} name='category' defaultValue="Pick a browser" className="select w-full">
                                    <option disabled={true}>Select a category</option>
                                    <option>Salad</option>
                                    <option>soup</option>
                                    <option>pizza</option>
                                    <option>dessert</option>
                                    <option>drinks</option>
                                    <option>offered</option>
                                </select>
                            </fieldset>
                        </div>
                        <div className='flex-1'>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend text-lg font-semibold">Price*</legend>
                                <input type="number" step="any" name='price' {...register("price")} className="input w-full" placeholder="price" />
                            </fieldset>
                        </div>
                    </div>
                    <div>
                        <fieldset className="fieldset text-lg font-semibold">
                            <legend className="fieldset-legend">Recipe Details*</legend>
                            <textarea className="textarea h-24 w-full" name='recipe' {...register("recipe")} placeholder="Recipe Details"></textarea>
                        </fieldset>
                    </div>
                    <div>
                        <fieldset className="fieldset">
                            <input type="file" name='image' {...register('image')} className="file-input" />
                        </fieldset>
                    </div>
                    <div>
                        <button className='btn'><FaUtensils></FaUtensils> Add item</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddItems;