import axios from "axios";


const api = axios.create({
    baseURL: "https://web-app-assignment-ttpa.onrender.com/api",
    withCredentials: true

});

export default api;
