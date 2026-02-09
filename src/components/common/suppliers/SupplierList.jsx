import { useEffect, useState } from "react";
import { Pencil, Trash2, Search } from "lucide-react";
import { getSuppliers, deleteSupplier } from "../../../api/supplier.api";
import SupplierForm from "./SupplierForm";
import "../../../style/SupplierList.css";

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchSuppliers(); 
  }, []);

  const fetchSuppliers = async () => {
    // const data = await getSuppliers();
    const data = [
      { name: "Supplier A", phone: "123-456-7890", email: "supplierA@example.com" },
      { name: "Supplier B", phone: "987-654-3210", email: "supplierB@example.com" },
      { name: "Supplier C", phone: "555-555-5555", email: "supplierC@example.com" },
    ];
    setSuppliers(data);
    setFilteredSuppliers(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;
    await deleteSupplier(id);
    fetchSuppliers();
  };

  // 🔍 Search logic
  const handleSearch = (value) => {
    setSearch(value);

    const filtered = suppliers.filter((s) =>
      `${s.name} ${s.phone} ${s.email}`
        .toLowerCase()
        .includes(value.toLowerCase())
    );

    setFilteredSuppliers(filtered);
  };

  return (
    <div className="supplierlist">
      <h2 className="supplierlist-title">Suppliers</h2>

      <div className="supplierlist-content">
        {/* Header */}
        <div className="supplierlist-header">
          {/* Search */}
          <div className="supplierlist-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search supplier..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <button
            className="supplierlist-btn"
            onClick={() => setShowForm(true)}
          >
            + Add Supplier
          </button>
        </div>

        {showForm && (
          <SupplierForm
            onClose={() => {
              setShowForm(false);
              setEditData(null);
            }}
            onSuccess={fetchSuppliers}
            editData={editData}
          />
        )}

        {/* Table */}
        <table className="supplierlist-table">
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>Name</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuppliers.map((s, index) => (
              <tr key={index}>
                <td>{filteredSuppliers.length - index}</td>
                <td>{s.name}</td>
                <td>{s.phone}</td>
                <td>{s.email}</td>
                <td className="supplierlist-actions">
                  <button
                    className="supplierlist-edit"
                    onClick={() => {
                      setEditData(s);
                      setShowForm(true);
                    }}
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    className="supplierlist-delete"
                    onClick={() => handleDelete(s._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredSuppliers.length === 0 && (
              <tr>
                <td colSpan="5" className="supplierlist-empty">
                  No suppliers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
