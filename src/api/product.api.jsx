import axios from "axios";

const API = "http://localhost:5000/api/products";

export const getProducts = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const addProduct = async (data) => {
  await axios.post(API, data);
};

export const updateProduct = async (id, data) => {
  await axios.put(`${API}/${id}`, data);
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API}/${id}`);
};
