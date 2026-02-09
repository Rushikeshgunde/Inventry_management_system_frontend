import axios from "axios";

const API = "http://localhost:5000/api/suppliers";

export const getSuppliers = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const addSupplier = async (data) => {
  await axios.post(API, data);
};

export const updateSupplier = async (id, data) => {
  await axios.put(`${API}/${id}`, data);
};

export const deleteSupplier = async (id) => {
  await axios.delete(`${API}/${id}`);
};
