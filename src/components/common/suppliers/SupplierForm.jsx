import { useEffect, useState } from "react";
import {addSupplier,updateSupplier} from "../../../api/supplier.api";
export default function SupplierForm({ onClose, onSuccess, editData }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Name and phone are required");
      return;
    }

    if (editData) {
      await updateSupplier(editData._id, form);
    } else {
      await addSupplier(form);
    }

    onSuccess();
    onClose();
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h3>{editData ? "Edit Supplier" : "Add Supplier"}</h3>

        <input
          name="name"
          placeholder="Supplier Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email (optional)"
          value={form.email}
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
