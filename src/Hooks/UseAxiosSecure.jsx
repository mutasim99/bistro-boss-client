import axios from "axios";
import { useNavigate } from "react-router";
import UseAuth from "./UseAuth";

const axiosSecure = axios.create({
    baseURL: 'https://bistro-boss-server-inky-pi.vercel.app'
})

const UseAxiosSecure = () => {
    const {SignOutUser} = UseAuth();
    const navigate = useNavigate();
    // axios interceptors by request 
    axiosSecure.interceptors.request.use(function (config) {
        const token = localStorage.getItem('access-token');
        config.headers.authorization = `Bearer ${token}`
        return config;
    }, function (error) {
        return Promise.reject(error);
    })

    // axios inteceptors by response

    axiosSecure.interceptors.response.use(function (response) {
        return response;
    }, function (error) {
        const status = error.response.status
        // console.log("authrization error", status);
        if (status == 401 || status === 403) {
            SignOutUser();
            navigate('/login')
        }
        return Promise.reject(error)
    })
    return axiosSecure;
};

export default UseAxiosSecure;