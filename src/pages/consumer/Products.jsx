
import { useState, useEffect } from "react";
import {
  Milk,
  ShoppingCart,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("name");

      if (error) {
        console.error("Products fetch error:", error.message);
        setError(error.message);
      } else {
        setProducts(data);
      }

      setLoading(false);
    };

    fetchProducts();
  }, []);

  const updateQuantity = (id, change) => {
    setCart((previous) => {
      const nextQuantity = (previous[id] || 0) + change;
      const updated = { ...previous };

      if (nextQuantity <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQuantity;
      }

      return updated;
    });

    setMessage("");
  };

  const cartCount = Object.values(cart).reduce(
    (sum, qty) => sum + qty,
    0
  );

  const cartTotal = products.reduce(
    (sum, product) =>
      sum + Number(product.price) * (cart[product.id] || 0),
    0
  );

  const getEmoji = (name) => {
    const emojis = {
      "Cow Milk": "🥛",
      "Buffalo Milk": "🥛",
      "Toned Milk": "🥛",
      Curd: "🥣",
      Paneer: "🧀",
      Ghee: "🧈",
    };

    return emojis[name] || "🥛";
  };

  return (
    <main className="products-page">
      <header className="products-header">
        <button
          className="back-button"
          type="button"
          onClick={() => window.history.back()}
        >
          <ArrowLeft size={20} />
        </button>

        <div>
          <h1>Our Products</h1>
          <p>Fresh dairy products for your family</p>
        </div>

        <div className="cart-count">
          <ShoppingCart size={21} />
          <span>{cartCount}</span>
        </div>
      </header>

      <section className="products-intro">
        <Milk size={30} />
        <div>
          <h2>Freshness delivered daily</h2>
          <p>Choose your favourite dairy products.</p>
        </div>
      </section>

      {loading && (
        <p className="cart-message">Loading products...</p>
      )}

      {error && (
        <p className="cart-message">
          Unable to load products: {error}
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="cart-message">No products available.</p>
      )}

      {!loading && !error && (
        <section className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-emoji">
                {getEmoji(product.name)}
              </div>

              <div className="product-details">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <span>{product.unit}</span>

                <div className="product-bottom">
                  <strong>₹{Number(product.price)}</strong>

                  {cart[product.id] ? (
                    <div className="quantity-control">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                      >
                        <Minus size={15} />
                      </button>

                      <span>{cart[product.id]}</span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  ) : (
                    <button
                      className="add-button"
                      type="button"
                      onClick={() => updateQuantity(product.id, 1)}
                    >
                      <Plus size={15} /> Add
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {cartCount > 0 && (
        <section className="cart-summary">
          <div>
            <strong>{cartCount} items</strong>
            <p>Cart total: ₹{cartTotal}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              setMessage("Items added to your demo cart!")
            }
          >
            View Cart
          </button>
        </section>
      )}

      {message && <p className="cart-message">{message}</p>}
    </main>
  );
}

export default Products;
