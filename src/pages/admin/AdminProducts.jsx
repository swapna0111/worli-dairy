
import { useState } from "react";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
// @ts-expect-error: CSS side-effect imports are handled by the Vite build configuration.
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([
    { id: 1, name: "Cow Milk", size: "500 ml", price: 60, active: true },
    { id: 2, name: "Buffalo Milk", size: "500 ml", price: 70, active: true },
    { id: 3, name: "Toned Milk", size: "1 Litre", price: 64, active: true },
    { id: 4, name: "Curd", size: "500 g", price: 45, active: true },
    { id: 5, name: "Paneer", size: "200 g", price: 90, active: false },
  ]);

  const [name, setName] = useState("");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  const saveProduct = (e) => {
    e.preventDefault();

    if (!name.trim() || !size.trim() || Number(price) <= 0) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingId) {
      setProducts((previous) =>
        previous.map((product) =>
          product.id === editingId
            ? { ...product, name, size, price: Number(price) }
            : product
        )
      );
    } else {
      setProducts((previous) => [
        ...previous,
        {
          id: Date.now(),
          name,
          size,
          price: Number(price),
          active: true,
        },
      ]);
    }

    resetForm();
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setSize(product.size);
    setPrice(String(product.price));
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );

    if (editingId === id) resetForm();
  };

  const toggleProduct = (id) => {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? { ...product, active: !product.active }
          : product
      )
    );
  };

  const resetForm = () => {
    setName("");
    setSize("");
    setPrice("");
    setEditingId(null);
  };

  return (
    <div className="admin-products">
      <header className="products-page-header">
        <div>
          <h2>Product Management</h2>
          <p>Manage your dairy products and prices.</p>
        </div>
        <Package size={28} />
      </header>

      <form className="product-form" onSubmit={saveProduct}>
        <h3>{editingId ? "Update Product" : "Add New Product"}</h3>

        <label>Product Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Example: Full Cream Milk"
          required
        />

        <label>Product Size</label>
        <input
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="Example: 500 ml"
          required
        />

        <label>Price (₹)</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
          required
        />

        <div className="product-form-actions">
          <button type="submit" className="save-product-btn">
            <Plus size={17} />
            {editingId ? "Update Product" : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-product-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h3 className="product-list-heading">
        All Products ({products.length})
      </h3>

      {products.map((product) => (
        <div className="admin-product-card" key={product.id}>
          <div className="admin-product-info">
            <h3>{product.name}</h3>
            <p>{product.size}</p>
            <strong>₹{product.price}</strong>
            <span className={product.active ? "active-label" : "inactive-label"}>
              {product.active ? "Active" : "Inactive"}
            </span>
          </div>

          <div className="admin-product-actions">
            <button
              onClick={() => editProduct(product)}
              title="Edit product"
            >
              <Pencil size={17} />
            </button>

            <button
              onClick={() => toggleProduct(product.id)}
              title="Enable or disable product"
            >
              {product.active ? "Disable" : "Enable"}
            </button>

            <button
              className="delete-product-btn"
              onClick={() => deleteProduct(product.id)}
              title="Delete product"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>
      ))}

      <p className="admin-product-note">
        Demo only: product changes are currently stored in React state.
      </p>
    </div>
  );
}

export default AdminProducts;
