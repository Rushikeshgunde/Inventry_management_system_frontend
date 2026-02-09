import axios from "axios";

const API = "http://localhost:5000/api/stock-history";

export const getStockHistory = async () => {
  const res = await axios.get(API);
  return res.data;
};
``