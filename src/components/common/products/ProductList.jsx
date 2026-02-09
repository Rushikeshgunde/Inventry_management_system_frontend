import { useEffect, useState } from "react";
import { Pencil, Trash2, Search } from "lucide-react";
import { getProducts, deleteProduct } from "../../../api/product.api.jsx";
import ProductForm from "../products/ProductForm.jsx";
import "../../../style/ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    // const data = await getProducts();
    const data = [
      { name: "Laptop", price: "40000", stock: "12" },
      { name: "Oppo", price: "30000", stock: "120" },
      { name: "Mouse", price: "1000", stock: "100" },
      { name: "Keyboard", price: "1500", stock: "50" },
    ];
    setProducts(data);
    setFilteredProducts(data);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await deleteProduct(id);
    fetchProducts();
  };

  // 🔍 Search Logic
  const handleSearch = (value) => {
    setSearch(value);

    const filtered = products.filter((p) =>
      `${p.name} ${p.price} ${p.stock}`
        .toLowerCase()
        .includes(value.toLowerCase())
    );

    setFilteredProducts(filtered);
  };

  return (
    <div className="productlist">
      <h2>Products</h2>

      <div className="productlist-content">
        {/* Header */}
        <div className="productlist-header">
          {/* Search */}
          <div className="productlist-search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <button
            className="productlist-btn"
            onClick={() => setShowForm(true)}
          >
            + Add Product
          </button>
        </div>

        {showForm && (
          <ProductForm
            onClose={() => {
              setShowForm(false);
              setEditProduct(null);
            }}
            onSuccess={fetchProducts}
            editData={editProduct}
          />
        )}

        {/* Table */}
        <table className="productlist-table">
          <thead>
            <tr>
              <th>Sr.No</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((p, index) => (
              <tr key={index}>
                <td>{filteredProducts.length - index}</td>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.stock}</td>
                <td>
                  <button
                    className="productlist-btn"
                    onClick={() => {
                      setEditProduct(p);
                      setShowForm(true);
                    }}
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    className="productlist-btn"
                    onClick={() => handleDelete(p._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="5" className="productlist-empty">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
