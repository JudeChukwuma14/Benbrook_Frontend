
import axios from "axios";
const BASE_URL = 'https://benbrook-e-com.onrender.com'


const api = axios.create({
    baseURL: `${BASE_URL}/api/v1/product`,
    headers: {
        "Content-Type": "application/json"
    }
})


export const getAllProduct = async(data)=>{
    try {
        const res = await api.get("/get_all_products", data)
        return res.data
        
    } catch (error) {
        console.error(error.message)
    }
}

export const getOneProduct = async(id)=>{
    try {
        const res = await api.get(`/${id}`)
        return res.data
    } catch (error) {
        console.error(error.message)
    }
}