import axios from "axios";
import product from "../pages/Products/Products";
const API = "http://localhost:3001/api";

export const getProducts = async () => {

    const response = await axios.get(`${API}/products`);

    return response.data;

};
export const createProduct = async (producto) => {

    const response = await axios.post(
        `${API}/products`,
        producto
    );

    return response.data;

};
export const updateProduct = async (id, producto) => {

    const response = await axios.put(
        `${API}/products/${id}`,
        producto
    );

    return response.data;

};
export const deleteProduct = async (id) => {

    const response = await axios.delete(
        `${API}/products/${id}`
    );

    return response.data;

};