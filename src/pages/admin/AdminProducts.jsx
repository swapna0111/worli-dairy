
import { useState, useEffect } from "react";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import { supabase } from "../../lib/supabase";
// @ts-expect-error: CSS side-effect imports are handled by the Vite build configuration.
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch products from Supabase
  const fetchProducts = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("name");

    if (error) {
      setMessage(error.message);
    } else {
      setProducts(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setName("");
    setSize("");
    setPrice("");
    setEditingId(null);
  };

  // Add or update product
  const saveProduct = async (e) => {
    e.preventDefault();

    if (!name.trim() || !size.trim() || Number(price) <= 0) {
      setMessage("Please enter valid product details.");
      return;
    }

    setSaving(true);
    setMessage("");

    let result;

    if (editingId) {
      result = await supabase
        .from("products")
        .update({
          name: name.trim(),
          unit: size.trim(),
          price: Number(price),
        })
        .eq("id", editingId);
    } else {
      result = await supabase
        .from("products")
        .insert({
          name: name.trim(),
          description: "Fresh dairy product",
          unit: size.trim(),
          price: Number(price),
          is_active: true,
        });
    }

    if (result.error) {
      setMessage(result.error.message);
    } else {
      setMessage(
        editingId
          ? "Product updated successfully!"
          : "Product added successfully!"
      );
      resetForm();
      await fetchProducts();
    }

    setSaving(false);
  };

  // Edit product
  const editProduct = (product) => {
    setEditingId(product.id);
    setName(product.name);
    setSize(product.unit);
    setPrice(String(product.price));
    setMessage("");
  };

  // Delete product
  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    setMessage("");

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Product deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchProducts();
    }
  };

  // Enable or disable product
  const toggleProduct = async (product) => {
    setMessage("");

    const { error } = await supabase
      .from("products")
      .update({ is_active: !product.is_active })
      .eq("id", product.id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Product status updated!");
      await fetchProducts();
    }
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
          <button
            type="submit"
            className="save-product-btn"
            disabled={saving}
          >
            <Plus size={17} />
            {saving
              ? "Saving..."
              : editingId
                ? "Update Product"
                : "Add Product"}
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

      {message && <p className="admin-product-note">{message}</p>}

      {loading ? (
        <p>Loading products...</p>
      ) : (
        products.map((product) => (
          <div className="admin-product-card" key={product.id}>
            <div className="admin-product-info">
              <h3>{product.name}</h3>
              <p>{product.unit}</p>
              <strong>₹{product.price}</strong>

              <span
                className={
                  product.is_active
                    ? "active-label"
                    : "inactive-label"
                }
              >
                {product.is_active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="admin-product-actions">
              <button
                type="button"
                onClick={() => editProduct(product)}
                title="Edit product"
              >
                <Pencil size={17} />
              </button>

              <button
                type="button"
                onClick={() => toggleProduct(product)}
                title="Enable or disable product"
              >
                {product.is_active ? "Disable" : "Enable"}
              </button>

              <button
                type="button"
                className="delete-product-btn"
                onClick={() => deleteProduct(product.id)}
                title="Delete product"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminProducts;
