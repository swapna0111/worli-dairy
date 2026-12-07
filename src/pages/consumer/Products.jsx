
import { useState } from "react";
import { Milk, ShoppingCart, Plus, Minus, ArrowLeft } from "lucide-react";
import "./Products.css";

const initialProducts = [
  { id: 1, name: "Cow Milk", description: "Fresh cow milk", quantity: "500 ml", price: 60, emoji: "🥛" },
  { id: 2, name: "Buffalo Milk", description: "Rich and creamy milk", quantity: "500 ml", price: 70, emoji: "🥛" },
  { id: 3, name: "Toned Milk", description: "Daily fresh toned milk", quantity: "1 Litre", price: 64, emoji: "🥛" },
  { id: 4, name: "Curd", description: "Fresh homemade curd", quantity: "500 g", price: 45, emoji: "🥣" },
  { id: 5, name: "Paneer", description: "Soft fresh paneer", quantity: "200 g", price: 90, emoji: "🧀" },
  { id: 6, name: "Ghee", description: "Pure dairy ghee", quantity: "500 ml", price: 300, emoji: "🧈" },
];

function Products() {
  const [cart, setCart] = useState({});
  const [message, setMessage] = useState("");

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

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const cartTotal = initialProducts.reduce(
    (sum, product) => sum + product.price * (cart[product.id] || 0),
    0
  );

  return (
    <main className="products-page">
      <header className="products-header">
        <button className="back-button" type="button" onClick={() => window.history.back()}>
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

      <section className="product-grid">
        {initialProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-emoji">{product.emoji}</div>
            <div className="product-details">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <span>{product.quantity}</span>
              <div className="product-bottom">
                <strong>₹{product.price}</strong>

                {cart[product.id] ? (
                  <div className="quantity-control">
                    <button type="button" onClick={() => updateQuantity(product.id, -1)}>
                      <Minus size={15} />
                    </button>
                    <span>{cart[product.id]}</span>
                    <button type="button" onClick={() => updateQuantity(product.id, 1)}>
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

      {cartCount > 0 && (
        <section className="cart-summary">
          <div>
            <strong>{cartCount} items</strong>
            <p>Cart total: ₹{cartTotal}</p>
          </div>
          <button type="button" onClick={() => setMessage("Items added to your demo cart!")}>
            View Cart
          </button>
        </section>
      )}

      {message && <p className="cart-message">{message}</p>}
    </main>
  );
}

export default Products;
