import axios from 'axios'

export const api = axios.create({
    baseURL : 'https://product-equiery.onrender.com/api'
})