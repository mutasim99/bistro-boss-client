import axios from "axios";

const axiosPblic = axios.create({
    baseURL: 'https://bistro-boss-server-inky-pi.vercel.app'
})

const UseAxiosPublic = () => {
    return axiosPblic;
};

export default UseAxiosPublic;