import { useEffect, useState } from "react";
import { addProduct, updateProduct } from "../../../api/product.api.jsx";
import "../../../style/ProductForm.css";

export default function ProductForm({ onClose, onSuccess, editData }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.stock) {
      alert("All fields required");
      return;
    }

    if (editData) {
      await updateProduct(editData._id, form);
    } else {
      await addProduct(form);
    }

    onSuccess();
    onClose();
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h3>{editData ? "Edit Product" : "Add Product"}</h3>

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="price"
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={handleChange}
        />

        <input
          name="stock"
          placeholder="Stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
        />

        <div className="actions">
          <button type="submit">
            {editData ? "Update" : "Save"}
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
